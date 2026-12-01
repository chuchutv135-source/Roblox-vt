import argparse
import json
import re
import subprocess
from pathlib import Path

import numpy as np
import soundfile as sf
from kokoro_onnx import Kokoro
from scipy.signal import resample_poly

ROOT = Path(__file__).resolve().parent.parent
MODEL_PATH = ROOT / "models" / "kokoro-v1.0.onnx"
VOICES_PATH = ROOT / "models" / "voices-v1.0.bin"

SR = 24000
FPS = 30


def trim_silence(samples: np.ndarray, threshold: float = 0.012, pad: int = 720) -> np.ndarray:
    idx = np.where(np.abs(samples) > threshold)[0]
    if len(idx) == 0:
        return samples
    start = max(0, int(idx[0]) - pad)
    end = min(len(samples), int(idx[-1]) + pad)
    return samples[start:end]


def pitch_and_speed_shift(samples: np.ndarray, factor: float) -> np.ndarray:
    up = 100
    down = int(round(100 * factor))
    return resample_poly(samples.astype(np.float64), up, down).astype(np.float32)


def compute_mouth_frames(audio: np.ndarray, sr: int = SR, fps: int = FPS) -> list[list[float]]:
    hop = sr // fps
    n_frames = int(np.ceil(len(audio) / hop))
    frames: list[list[float]] = []
    for i in range(n_frames):
        seg = audio[i * hop : (i + 1) * hop]
        if len(seg) == 0:
            frames.append([0.0, 0.0, 0.0])
            continue
        rms = float(np.sqrt(np.mean(seg * seg)))
        # Normalize energy to 0..1
        open_amt = min(1.0, max(0.0, (rms - 0.015) * 4.5))
        if open_amt < 0.05:
            frames.append([0.0, 0.0, 0.0])
            continue
        # Rough spectral centroid proxy for wide vs round
        spec = np.abs(np.fft.rfft(seg))
        freqs = np.fft.rfftfreq(len(seg), 1.0 / sr)
        total = float(np.sum(spec)) + 1e-8
        centroid = float(np.sum(freqs * spec) / total)
        wide = round(min(0.6, max(0.0, (centroid - 900.0) / 3500.0)) * open_amt, 2)
        rnd = round(min(0.6, max(0.0, (2200.0 - centroid) / 2800.0)) * open_amt, 2)
        frames.append([round(open_amt, 2), wide, rnd])
    return frames


def main():
    parser = argparse.ArgumentParser(description="Generate rsw voice.mp3, timing.json, mouth.json via Kokoro TTS")
    parser.add_argument("--story", required=True, help="Path to rsw/story.json")
    parser.add_argument("--out-dir", required=True, help="Path to rsw/voice directory")
    parser.add_argument("--voice", default="am_adam")
    parser.add_argument("--base-speed", type=float, default=1.04)
    parser.add_argument("--pitch-factor", type=float, default=1.35)
    args = parser.parse_args()

    story_path = Path(args.story)
    story = json.loads(story_path.read_text(encoding="utf-8"))
    beats = story["beats"]

    out_dir = Path(args.out_dir)
    out_dir.mkdir(parents=True, exist_ok=True)

    print(f"Loading Kokoro ONNX ({args.voice}, speed={args.base_speed}, pitch={args.pitch_factor})...")
    kokoro = Kokoro(str(MODEL_PATH), str(VOICES_PATH))

    pause_samples = int(SR * 0.10)
    lead_samples = int(SR * 0.12)
    tail_samples = int(SR * 0.50)

    segments = [np.zeros(lead_samples, dtype=np.float32)]
    cursor = lead_samples
    timing_lines = []

    for idx, beat in enumerate(beats):
        text = beat["line"]
        raw, sr = kokoro.create(text, voice=args.voice, speed=args.base_speed, lang="en-us")
        assert sr == SR
        trimmed = trim_silence(raw)
        shifted = pitch_and_speed_shift(trimmed, args.pitch_factor)

        fade = min(int(SR * 0.005), len(shifted) // 4)
        if fade > 1:
            shifted[:fade] *= np.linspace(0.0, 1.0, fade, dtype=np.float32)
            shifted[-fade:] *= np.linspace(1.0, 0.0, fade, dtype=np.float32)

        peak = float(np.max(np.abs(shifted))) or 1.0
        shifted = (shifted / peak) * 0.88

        start_sec = cursor / SR
        dur_sec = len(shifted) / SR
        end_sec = start_sec + dur_sec

        words_raw = text.split()
        weights = [max(1, len(re.sub(r"[^A-Za-z0-9]", "", w))) for w in words_raw]
        total_w = sum(weights) or 1
        w_cur = start_sec
        words_out = []
        for wi, (w, wt) in enumerate(zip(words_raw, weights)):
            w_dur = (wt / total_w) * dur_sec if wi < len(words_raw) - 1 else (end_sec - w_cur)
            words_out.append({
                "word": w,
                "start": round(w_cur - start_sec, 3),
                "end": round((w_cur + w_dur) - start_sec, 3),
            })
            w_cur += w_dur

        beat["seconds"] = round(dur_sec + (pause_samples / SR), 3)
        timing_lines.append({
            "index": idx,
            "text": text,
            "start": round(start_sec, 3),
            "end": round(end_sec + (pause_samples / SR), 3),
            "words": words_out,
        })

        segments.append(shifted)
        segments.append(np.zeros(pause_samples, dtype=np.float32))
        cursor += len(shifted) + pause_samples

    segments.append(np.zeros(tail_samples, dtype=np.float32))
    full_audio = np.concatenate(segments)
    total_dur = len(full_audio) / SR

    wav_path = out_dir / "voice.wav"
    mp3_path = out_dir / "voice.mp3"
    sf.write(str(wav_path), full_audio, SR, subtype="PCM_16")
    subprocess.run(
        ["ffmpeg", "-v", "error", "-y", "-i", str(wav_path), "-codec:a", "libmp3lame", "-b:a", "192k", str(mp3_path)],
        check=True,
    )
    wav_path.unlink(missing_ok=True)

    timing = {
        "provider": "kokoro",
        "voice": args.voice,
        "duration": round(total_dur, 3),
        "lines": timing_lines,
    }
    (out_dir / "timing.json").write_text(json.dumps(timing, indent=1), encoding="utf-8")

    mouth = {"fps": FPS, "frames": compute_mouth_frames(full_audio, SR, FPS)}
    (out_dir / "mouth.json").write_text(json.dumps(mouth, separators=(",", ":")), encoding="utf-8")

    story_path.write_text(json.dumps(story, indent=1), encoding="utf-8")
    print(f"Generated {mp3_path} ({total_dur:.2f}s, {len(timing_lines)} lines, {len(mouth['frames'])} mouth frames)")


if __name__ == "__main__":
    main()
