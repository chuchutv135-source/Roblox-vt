import React, {useLayoutEffect} from 'react';
import {
  AbsoluteFill,
  Audio,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import cuesData from '../data/eye-power-cues.json';
import {RobloxTown, type TownMood} from '../scene/RobloxTown';
import {RobloxSeedCharacter} from '../components/RobloxSeedCharacter';
import {ShortsHUD, type CaptionCue} from '../components/ShortsHUD';
import {
  AbsorptionRing,
  PowerAura,
  TelekinesisBall,
} from '../components/Superpower16Props';
import {
  EyeOrbBadge,
  FireBurst,
  IceSpireCluster,
  RainbowPrismAura,
  TimeRingHalo,
  VineGrowth,
} from '../components/EyePowerProps';
import type {PoseName} from '../animation/poses';
import type {FaceId} from '../assets/catalog';

export const EYE_POWER_DURATION = cuesData.durationInFrames;
const CAPTIONS = ((cuesData as {captions?: CaptionCue[]}).captions ?? []) as CaptionCue[];
const BEATS = cuesData.beatTimings;

// Switch camera angle every CUT_FRAMES (0.5 s at 30 fps)
const CUT_FRAMES = 15;
// Blend pose over first BLEND_FRAMES of each mini-cut
const BLEND_FRAMES = 10;

interface ShotCamera {
  pos: [number, number, number];
  lookAt: [number, number, number];
  fov: number;
}

const CameraController: React.FC<ShotCamera> = ({pos, lookAt, fov}) => {
  const {camera, gl, scene} = useThree();
  useLayoutEffect(() => {
    camera.position.set(pos[0], pos[1], pos[2]);
    if ('fov' in camera && typeof camera.fov === 'number') {
      (camera as {fov: number}).fov = fov;
    }
    camera.lookAt(lookAt[0], lookAt[1], lookAt[2]);
    camera.updateProjectionMatrix();
    gl.render(scene, camera);
  }, [camera, gl, scene, pos[0], pos[1], pos[2], lookAt[0], lookAt[1], lookAt[2], fov]);
  return null;
};

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * Math.max(0, Math.min(1, t));
}

function getBeatIndex(frame: number): number {
  for (let i = 0; i < BEATS.length; i++) {
    if (frame <= BEATS[i].endFrame) return i;
  }
  return BEATS.length - 1;
}

type H = readonly [number, number, number];
const W = (dx = 0, dz = 0): ShotCamera => ({pos: [dx, 5.2, 5.5 + dz], lookAt: [0, 3.5, -7], fov: 54});
const MW = (dx = 0): ShotCamera => ({pos: [dx, 4.6, 2.5], lookAt: [0, 3.8, -6.5], fov: 48});
const CU = (h: H, d = 2.8, fov = 36): ShotCamera => ({pos: [h[0], h[1], h[2] + d], lookAt: [h[0], h[1], h[2]], fov});
const ECU = (h: H): ShotCamera => ({pos: [h[0], h[1], h[2] + 1.6], lookAt: [h[0], h[1], h[2]], fov: 26});
const L = (dx = 0): ShotCamera => ({pos: [dx, 1.5, 1.5], lookAt: [0, 4.5, -6.2], fov: 44});
const BH = (): ShotCamera => ({pos: [0, 4.6, -9.5], lookAt: [0, 4.0, 2.0], fov: 46});
const OTS = (fx: number, tx: number, tz: number): ShotCamera => ({pos: [fx, 3.8, -4.0], lookAt: [tx, 4.2, tz], fov: 44});

// Character head positions in town
const ELI: H = [0, 4.4, -6.2];
const MAYA: H = [-3.6, 4.4, -6.5];
const KAI: H = [3.6, 4.4, -6.5];
const ZARA: H = [-2.2, 4.4, -8.2];
const VALE: H = [2.4, 4.4, -8.2];

interface MSD {
  cam: ShotCamera;
  ep: PoseName;
  ef: FaceId;
}
const ms = (c: ShotCamera, ep: PoseName, ef: FaceId): MSD => ({cam: c, ep, ef});

function getMiniShots(shotIdx: number): MSD[] {
  switch (shotIdx) {
    // HOOK 1: eye color determines superpower
    case 0:
      return [
        ms(W(), 'idle', 'woah'),
        ms(CU(MAYA), 'point', 'smug'),
        ms(CU(KAI), 'point', 'yeah'),
        ms(CU(ZARA), 'wave', 'happy'),
        ms(MW(-1.5), 'idle', 'woah'),
        ms(ECU(ELI), 'idle', 'confused'),
      ];
    // HOOK 2: red fire, blue ice, green nature
    case 1:
      return [
        ms(CU(MAYA), 'point', 'smug'),
        ms({pos: [-3.6, 3.2, -3.5], lookAt: [-3.6, 2.2, -5.8], fov: 32}, 'idle', 'woah'),
        ms(CU(KAI), 'point', 'yeah'),
        ms({pos: [3.6, 2.8, -3.5], lookAt: [3.6, 1.8, -5.8], fov: 32}, 'idle', 'woah'),
        ms(CU(ZARA), 'wave', 'bigSmile'),
        ms(W(1.5), 'idle', 'woah'),
      ];
    // WORLD 1: purple telekinesis, gold time
    case 2:
      return [
        ms(MW(), 'idle', 'woah'),
        ms(CU(ZARA), 'point', 'smug'),
        ms({pos: [-1.4, 4.3, -3.2], lookAt: [-1.4, 4.0, -5.8], fov: 28}, 'idle', 'woah'),
        ms(CU(VALE), 'point', 'smug'),
        ms(L(1.0), 'idle', 'woah'),
        ms(W(-1.5), 'idle', 'confused'),
      ];
    // WORLD 2: Eli born with grey eyes
    case 3:
      return [
        ms(ECU(ELI), 'idle', 'tired'),
        ms(CU(ELI), 'idle', 'scared'),
        ms(MW(), 'idle', 'tired'),
        ms(BH(), 'idle', 'confused'),
        ms(ECU(ELI), 'idle', 'tired'),
        ms(L(), 'idle', 'tired'),
      ];
    // WORLD 3: called Blank, nothing
    case 4:
      return [
        ms(W(), 'idle', 'tired'),
        ms(OTS(-2.0, 0, -6.2), 'idle', 'scared'),
        ms(CU(MAYA), 'talk', 'laugh'),
        ms(CU(KAI), 'talk', 'smug'),
        ms(ECU(ELI), 'idle', 'tired'),
        ms(MW(1.5), 'idle', 'scared'),
      ];
    // STAKES 1: Maya fire burst
    case 5:
      return [
        ms(CU(MAYA), 'point', 'smug'),
        ms({pos: [-2.0, 3.0, -3.5], lookAt: [-2.0, 2.0, -6.0], fov: 34}, 'shocked', 'scared'),
        ms(ECU(ELI), 'shocked', 'scared'),
        ms(MW(-1.0), 'idle', 'scared'),
        ms(L(-1.5), 'idle', 'woah'),
        ms(CU(MAYA), 'talk', 'bigSmile'),
      ];
    // STAKES 2: Kai ice spires
    case 6:
      return [
        ms(CU(KAI), 'point', 'yeah'),
        ms({pos: [2.2, 2.8, -3.5], lookAt: [2.2, 1.8, -6.0], fov: 34}, 'idle', 'woah'),
        ms(W(1.0), 'idle', 'tired'),
        ms(ECU(ELI), 'idle', 'tired'),
        ms(OTS(2.0, 0, -6.2), 'idle', 'scared'),
        ms(MW(), 'idle', 'tired'),
      ];
    // STAKES 3: Zara vines
    case 7:
      return [
        ms(CU(ZARA), 'point', 'bigSmile'),
        ms({pos: [-1.5, 2.6, -4.5], lookAt: [-1.5, 1.8, -7.5], fov: 36}, 'idle', 'tired'),
        ms(ECU(ELI), 'idle', 'scared'),
        ms(BH(), 'idle', 'tired'),
        ms(L(), 'idle', 'confused'),
        ms(W(-1.0), 'idle', 'tired'),
      ];
    // CLIMAX 1: 16th birthday, eyes burn
    case 8:
      return [
        ms(ECU(ELI), 'shocked', 'shocked'),
        ms(CU(ELI), 'shocked', 'ohMy'),
        ms(L(), 'shocked', 'shocked'),
        ms(ECU(ELI), 'shocked', 'ohMy'),
        ms(MW(), 'shocked', 'shocked'),
      ];
    // CLIMAX 2: glowing every color at once
    case 9:
      return [
        ms(ECU(ELI), 'point', 'woah'),
        ms(L(-1.0), 'point', 'woah'),
        ms(CU(MAYA), 'shocked', 'shocked'),
        ms(CU(KAI), 'shocked', 'ohMy'),
        ms(ECU(ELI), 'point', 'smug'),
        ms(MW(), 'point', 'woah'),
      ];
    // CLIMAX 3: fire roars from right hand
    case 10:
      return [
        ms(MW(), 'point', 'yeah'),
        ms({pos: [1.5, 3.2, -3.2], lookAt: [1.5, 2.4, -5.8], fov: 32}, 'point', 'yeah'),
        ms(ECU(ELI), 'point', 'smug'),
        ms(CU(MAYA), 'shocked', 'shocked'),
        ms(L(), 'point', 'yeah'),
        ms(W(), 'point', 'smug'),
      ];
    // TWIST 1: ice + vines burst
    case 11:
      return [
        ms(W(), 'point', 'yeah'),
        ms({pos: [-1.8, 2.8, -3.5], lookAt: [-1.8, 1.8, -6.0], fov: 34}, 'point', 'smug'),
        ms(CU(KAI), 'shocked', 'shocked'),
        ms(CU(ZARA), 'shocked', 'ohMy'),
        ms(ECU(ELI), 'point', 'smug'),
        ms(L(1.5), 'point', 'yeah'),
      ];
    // TWIST 2: time freezes + rocks float
    case 12:
      return [
        ms(W(-1.0), 'point', 'smug'),
        ms(ECU(ELI), 'idle', 'smug'),
        ms(CU(VALE), 'shocked', 'shocked'),
        ms(BH(), 'point', 'smug'),
        ms(L(-1.0), 'point', 'smug'),
        ms(MW(1.5), 'idle', 'smug'),
      ];
    // TWIST 3: Rainbow eyes - rarest in history
    case 13:
      return [
        ms(ECU(ELI), 'idle', 'smug'),
        ms(MW(), 'point', 'smug'),
        ms(CU(MAYA), 'shocked', 'ohMy'),
        ms(CU(KAI), 'shocked', 'shocked'),
        ms(L(), 'point', 'smug'),
        ms(W(2.0), 'point', 'smug'),
      ];
    // FINALE 1: Nobody called me Blank again
    case 14:
      return [
        ms(ECU(ELI), 'idle', 'smug'),
        ms(MW(), 'wave', 'bigSmile'),
        ms(L(-1.0), 'idle', 'smug'),
        ms(BH(), 'idle', 'smug'),
        ms(ECU(ELI), 'idle', 'bigSmile'),
      ];
    // FINALE 2: Everyone gets one color. I got the whole rainbow.
    case 15:
    default:
      return [
        ms(W(), 'point', 'smug'),
        ms(ECU(ELI), 'idle', 'smug'),
        ms(CU(MAYA), 'idle', 'woah'),
        ms(CU(KAI), 'idle', 'ohMy'),
        ms(L(-1.5), 'point', 'smug'),
        ms(W(2.0), 'wave', 'bigSmile'),
      ];
  }
}

export const EyePowerShort: React.FC = () => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();

  const shotIdx = getBeatIndex(frame);
  const beat = BEATS[shotIdx];
  const beatSpan = Math.max(1, beat.endFrame - beat.startFrame);
  const t = Math.max(0, Math.min(1, (frame - beat.startFrame) / beatSpan));

  // Mini-cut system: cut every CUT_FRAMES, clamped >= 0 for TTS lead-in frames
  const localFrame = Math.max(0, frame - beat.startFrame);
  const miniCut = Math.floor(localFrame / CUT_FRAMES);
  const framesInCut = localFrame % CUT_FRAMES;
  const mt = 1 - (1 - framesInCut / CUT_FRAMES) ** 2;
  const poseAlpha = Math.min(1, framesInCut / BLEND_FRAMES);

  const miniShots = getMiniShots(shotIdx);
  const nShots = miniShots.length;
  const curMsIdx = ((miniCut % nShots) + nShots) % nShots;
  const prevMsIdx = ((miniCut - 1) % nShots + nShots) % nShots;
  const curMs = miniShots[curMsIdx];
  const prevMs = miniShots[prevMsIdx];

  const camPos = curMs.cam.pos;
  const animCam: ShotCamera = {
    pos: [
      camPos[0] + (curMs.cam.fov > 48 ? Math.sin(miniCut * 1.1) * 0.25 * mt : 0),
      camPos[1],
      camPos[2] - (curMs.cam.fov < 32 ? 0.3 * mt : curMs.cam.fov < 44 ? 0.15 * mt : 0),
    ],
    lookAt: curMs.cam.lookAt,
    fov: curMs.cam.fov - (curMs.cam.fov < 32 ? 1.0 * mt : 0),
  };

  const townMood: TownMood =
    shotIdx >= 8 && shotIdx <= 9 ? 'night' :
    shotIdx >= 10 && shotIdx <= 13 ? 'alert' : 'day';

  const eliIsRainbow = shotIdx >= 9;

  return (
    <AbsoluteFill style={{backgroundColor: '#000'}}>
      <Audio src={staticFile('audio/eye-power.wav')} />

      <ThreeCanvas
        width={width}
        height={height}
        shadows
        dpr={1}
        camera={{fov: 45, position: [0, 4.5, 4.0], near: 0.1, far: 150}}
        gl={{antialias: true, preserveDrawingBuffer: true}}
      >
        <CameraController pos={animCam.pos} lookAt={animCam.lookAt} fov={animCam.fov} />
        <RobloxTown mood={townMood} />

        {/* ── ELI (protagonist, center) ─────────────────── */}
        <RobloxSeedCharacter
          outfit="Casual_GreyHoodie"
          hair="Black_Messy_Anime"
          face={curMs.ef}
          skinColor="#F2CCA8"
          pose={curMs.ep}
          blendFromPose={prevMs.ep}
          blendAlpha={poseAlpha}
          position={[0, 0.2, -6.2]}
          phaseOffset={0}
        />
        <EyeOrbBadge
          position={[0, 5.8, -6.2]}
          color="#94a3b8"
          rainbow={eliIsRainbow}
          active={eliIsRainbow}
        />

        {/* ── TOWN CROWD (Maya=Red/Fire, Kai=Blue/Ice, Zara=Green/Nature, Vale=Gold/Time) */}
        <RobloxSeedCharacter
          outfit="School_Blazer_Girl"
          hair="Cute_Girl"
          face={shotIdx >= 9 ? 'shocked' : shotIdx === 4 ? 'laugh' : 'smug'}
          skinColor="#F2CCA8"
          pose={shotIdx === 1 || shotIdx === 5 ? 'point' : shotIdx >= 9 ? 'shocked' : 'idle'}
          position={[-3.6, 0.2, -6.5]}
          rotation={[0, 0.4, 0]}
          phaseOffset={0.5}
        />
        <EyeOrbBadge position={[-3.6, 5.8, -6.5]} color="#ef4444" />

        <RobloxSeedCharacter
          outfit="Street_Hoodie_Green"
          hair="Blonde"
          face={shotIdx >= 9 ? 'shocked' : shotIdx === 6 ? 'yeah' : 'smug'}
          skinColor="#E6B891"
          pose={shotIdx === 1 || shotIdx === 6 ? 'point' : shotIdx >= 9 ? 'shocked' : 'idle'}
          position={[3.6, 0.2, -6.5]}
          rotation={[0, -0.4, 0]}
          phaseOffset={1.0}
        />
        <EyeOrbBadge position={[3.6, 5.8, -6.5]} color="#38bdf8" />

        <RobloxSeedCharacter
          outfit="School_Cardigan"
          hair="Blonde_Bob"
          face={shotIdx >= 9 ? 'ohMy' : 'bigSmile'}
          skinColor="#F5DEC9"
          pose={shotIdx === 2 || shotIdx === 7 ? 'point' : shotIdx >= 11 ? 'shocked' : 'idle'}
          position={[-2.2, 0.2, -8.2]}
          rotation={[0, 0.25, 0]}
          phaseOffset={1.5}
        />
        <EyeOrbBadge position={[-2.2, 5.8, -8.2]} color="#22c55e" />

        <RobloxSeedCharacter
          outfit="Businessman_Suit"
          hair="Bacon_Brown"
          face={shotIdx >= 12 ? 'shocked' : 'smug'}
          skinColor="#E6B891"
          pose={shotIdx === 2 ? 'point' : shotIdx >= 12 ? 'shocked' : 'idle'}
          position={[2.4, 0.2, -8.2]}
          rotation={[0, -0.25, 0]}
          phaseOffset={0.8}
        />
        <EyeOrbBadge position={[2.4, 5.8, -8.2]} color="#eab308" />

        {/* ── BEAT-SPECIFIC POWER FX ────────────────────── */}
        {(shotIdx === 1 || shotIdx === 5) && (
          <FireBurst position={[-2.4, 0.4, -5.8]} scale={1.1} />
        )}
        {(shotIdx === 1 || shotIdx === 6) && (
          <IceSpireCluster position={[2.4, 0.2, -5.8]} progress={shotIdx === 6 ? t : 0.85} />
        )}
        {shotIdx === 2 && (
          <>
            <TelekinesisBall position={[-1.4, 4.1, -6.0]} color="#a855f7" />
            <TimeRingHalo position={[2.4, 2.5, -8.2]} />
          </>
        )}
        {shotIdx === 7 && (
          <VineGrowth position={[-1.5, 0.2, -7.2]} progress={t} />
        )}
        {shotIdx === 8 && (
          <PowerAura position={[0, 2.9, -6.2]} color="#f8fafc" radius={lerp(1.2, 2.2, t)} />
        )}
        {shotIdx === 9 && (
          <>
            <RainbowPrismAura position={[0, 2.9, -6.2]} radius={lerp(1.8, 2.8, t)} />
            <AbsorptionRing position={[0, 2.2, -6.2]} progress={t} color="#f472b6" />
          </>
        )}
        {shotIdx === 10 && (
          <>
            <RainbowPrismAura position={[0, 2.9, -6.2]} radius={2.6} />
            <FireBurst position={[1.5, 0.6, -5.6]} scale={1.35} />
          </>
        )}
        {shotIdx === 11 && (
          <>
            <RainbowPrismAura position={[0, 2.9, -6.2]} radius={2.8} />
            <IceSpireCluster position={[-1.8, 0.2, -5.8]} progress={t} />
            <VineGrowth position={[1.8, 0.2, -5.8]} progress={t} />
          </>
        )}
        {shotIdx === 12 && (
          <>
            <RainbowPrismAura position={[0, 2.9, -6.2]} radius={3.0} />
            <TimeRingHalo position={[0, 2.4, -6.2]} />
            <TelekinesisBall position={[-1.6, 4.2, -5.4]} color="#a855f7" />
            <TelekinesisBall position={[1.6, 3.8, -5.4]} color="#38bdf8" />
          </>
        )}
        {shotIdx >= 13 && (
          <>
            <RainbowPrismAura position={[0, 2.9, -6.2]} radius={3.2} />
            <FireBurst position={[-1.8, 0.5, -5.8]} scale={0.9} />
            <IceSpireCluster position={[1.9, 0.2, -5.8]} progress={1} />
            <TimeRingHalo position={[0, 2.5, -6.2]} />
          </>
        )}
      </ThreeCanvas>

      <ShortsHUD captions={CAPTIONS} />
    </AbsoluteFill>
  );
};
