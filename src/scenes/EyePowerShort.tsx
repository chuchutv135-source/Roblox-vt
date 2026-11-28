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

export const EYE_POWER_DURATION = cuesData.durationInFrames;
const CAPTIONS = ((cuesData as {captions?: CaptionCue[]}).captions ?? []) as CaptionCue[];
const BEATS = cuesData.beatTimings;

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
  const c = Math.max(0, Math.min(1, t));
  return a + (b - a) * c;
}

function getBeatIndex(frame: number): number {
  for (let i = 0; i < BEATS.length; i++) {
    if (frame <= BEATS[i].endFrame) return i;
  }
  return BEATS.length - 1;
}

export const EyePowerShort: React.FC = () => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();

  const shotIdx = getBeatIndex(frame);
  const beat = BEATS[shotIdx];
  const beatSpan = Math.max(1, beat.endFrame - beat.startFrame);
  const t = Math.max(0, Math.min(1, (frame - beat.startFrame) / beatSpan));

  const townMood: TownMood =
    shotIdx >= 8 && shotIdx <= 9 ? 'night' :
    shotIdx >= 10 && shotIdx <= 13 ? 'alert' : 'day';

  const eliIsRainbow = shotIdx >= 9;

  // ── Camera per beat (gentle lerp, pulled back for more surroundings) ────
  let cam: ShotCamera;
  switch (shotIdx) {
    case 0: // Hook 1: Wide town establishing — eye color = power
      cam = {pos: [lerp(-1.5, 1.5, t), 5.2, lerp(8.0, 6.5, t)], lookAt: [0, 3.5, -7.2], fov: 52};
      break;
    case 1: // Hook 2: Red fire, blue ice, green nature
      cam = {pos: [lerp(1.2, -1.0, t), 4.8, lerp(5.5, 4.0, t)], lookAt: [0, 3.8, -6.5], fov: 50};
      break;
    case 2: // World 1: Purple TK, gold time
      cam = {pos: [lerp(-1.6, 0.8, t), 4.6, lerp(4.5, 3.0, t)], lookAt: [0, 3.9, -6.5], fov: 48};
      break;
    case 3: // World 2: Eli born with grey eyes
      cam = {pos: [lerp(0.6, -0.5, t), 4.5, lerp(1.0, -0.5, t)], lookAt: [0, 4.4, -6.2], fov: 44};
      break;
    case 4: // World 3: Called "Blank"
      cam = {pos: [lerp(-1.5, 1.5, t), 5.0, lerp(7.5, 5.8, t)], lookAt: [0, 3.5, -7.0], fov: 52};
      break;
    case 5: // Stakes 1: Maya fire burst
      cam = {pos: [lerp(-2.5, -1.0, t), 4.6, lerp(4.0, 2.5, t)], lookAt: [-2.0, 3.6, -6.2], fov: 48};
      break;
    case 6: // Stakes 2: Kai ice fountain
      cam = {pos: [lerp(1.0, 2.5, t), 4.6, lerp(4.0, 2.5, t)], lookAt: [2.0, 3.6, -6.2], fov: 48};
      break;
    case 7: // Stakes 3: Zara grows vines
      cam = {pos: [lerp(-1.5, 0.5, t), 4.6, lerp(4.5, 3.0, t)], lookAt: [-1.0, 3.6, -7.0], fov: 48};
      break;
    case 8: // Climax 1: 16th birthday, eyes burn
      cam = {pos: [lerp(-1.2, 0.8, t), 4.5, lerp(4.5, 2.5, t)], lookAt: [0, 4.1, -6.2], fov: 48};
      break;
    case 9: // Climax 2: Glowing every color — close on Eli
      cam = {pos: [lerp(0.6, -0.5, t), 4.5, lerp(0.5, -0.8, t)], lookAt: [0, 4.4, -6.2], fov: 44};
      break;
    case 10: // Climax 3: Fire from right hand
      cam = {pos: [lerp(-1.0, 1.0, t), 4.6, lerp(4.0, 2.5, t)], lookAt: [0, 3.8, -6.2], fov: 48};
      break;
    case 11: // Twist 1: Ice + vines burst
      cam = {pos: [lerp(1.5, -1.5, t), 4.7, lerp(5.0, 3.5, t)], lookAt: [0, 3.8, -6.5], fov: 50};
      break;
    case 12: // Twist 2: Time freezes, rocks float
      cam = {pos: [lerp(-1.8, 0.5, t), 4.7, lerp(4.5, 2.5, t)], lookAt: [0, 3.8, -6.2], fov: 50};
      break;
    case 13: // Twist 3: Rainbow eyes revealed
      cam = {pos: [lerp(0.6, -0.5, t), 4.4, lerp(0.0, -1.2, t)], lookAt: [0, 4.4, -6.2], fov: 44};
      break;
    case 14: // Finale 1: Nobody called me Blank again
      cam = {pos: [lerp(-0.5, 0.5, t), 4.4, lerp(0.5, -0.5, t)], lookAt: [0, 4.4, -6.0], fov: 44};
      break;
    case 15: // Finale 2: Wide hero shot — rainbow
    default:
      cam = {pos: [lerp(0, -1.0, t), 5.0, lerp(7.5, 5.0, t)], lookAt: [0, 3.6, -6.5], fov: 52};
      break;
  }

  return (
    <AbsoluteFill style={{backgroundColor: '#000'}}>
      <Audio src={staticFile('audio/eye-power.wav')} />

      <ThreeCanvas width={width} height={height} shadows="percentage">
        <CameraController pos={cam.pos} lookAt={cam.lookAt} fov={cam.fov} />
        <RobloxTown mood={townMood} hideSigns={true} showLawBillboard={false} />

        {/* ── ELI (protagonist, center) ─────────────────── */}
        <RobloxSeedCharacter
          outfit="Casual_GreyHoodie"
          hair="Black_Messy_Anime"
          face={
            shotIdx <= 1 ? 'confused' :
            shotIdx <= 2 ? 'woah' :
            shotIdx <= 4 ? 'tired' :
            shotIdx <= 7 ? 'scared' :
            shotIdx === 8 ? 'shocked' :
            shotIdx === 9 ? 'woah' :
            shotIdx >= 10 ? 'smug' : 'confused'
          }
          skinColor="#F2CCA8"
          pose={
            shotIdx === 8 ? 'shocked' :
            shotIdx >= 10 ? 'point' : 'idle'
          }
          position={[0, 0.2, -6.2]}
        />
        <EyeOrbBadge
          position={[0, 5.8, -6.2]}
          color="#94a3b8"
          rainbow={eliIsRainbow}
          active={eliIsRainbow}
        />

        {/* ── MAYA (Red eyes / Fire) ────────────────────── */}
        <RobloxSeedCharacter
          outfit="School_Blazer_Girl"
          hair="Cute_Girl"
          face={shotIdx >= 9 ? 'shocked' : shotIdx === 4 ? 'laugh' : 'smug'}
          skinColor="#F2CCA8"
          pose={shotIdx === 1 || shotIdx === 5 ? 'point' : shotIdx >= 9 ? 'shocked' : 'idle'}
          position={[-3.6, 0.2, -6.5]}
          rotation={[0, 0.4, 0]}
        />
        <EyeOrbBadge position={[-3.6, 5.8, -6.5]} color="#ef4444" />

        {/* ── KAI (Blue eyes / Ice) ─────────────────────── */}
        <RobloxSeedCharacter
          outfit="Street_Hoodie_Green"
          hair="Blonde"
          face={shotIdx >= 9 ? 'shocked' : shotIdx === 6 ? 'yeah' : 'smug'}
          skinColor="#E6B891"
          pose={shotIdx === 1 || shotIdx === 6 ? 'point' : shotIdx >= 9 ? 'shocked' : 'idle'}
          position={[3.6, 0.2, -6.5]}
          rotation={[0, -0.4, 0]}
        />
        <EyeOrbBadge position={[3.6, 5.8, -6.5]} color="#38bdf8" />

        {/* ── ZARA (Green eyes / Nature) ────────────────── */}
        <RobloxSeedCharacter
          outfit="School_Cardigan"
          hair="Blonde_Bob"
          face={shotIdx >= 9 ? 'ohMy' : 'bigSmile'}
          skinColor="#F5DEC9"
          pose={shotIdx === 2 || shotIdx === 7 ? 'point' : shotIdx >= 11 ? 'shocked' : 'idle'}
          position={[-2.2, 0.2, -8.2]}
          rotation={[0, 0.25, 0]}
        />
        <EyeOrbBadge position={[-2.2, 5.8, -8.2]} color="#22c55e" />

        {/* ── VALE (Gold eyes / Time) ───────────────────── */}
        <RobloxSeedCharacter
          outfit="Businessman_Suit"
          hair="Bacon_Brown"
          face={shotIdx >= 12 ? 'shocked' : 'smug'}
          skinColor="#E6B891"
          pose={shotIdx === 2 ? 'point' : shotIdx >= 12 ? 'shocked' : 'idle'}
          position={[2.4, 0.2, -8.2]}
          rotation={[0, -0.25, 0]}
        />
        <EyeOrbBadge position={[2.4, 5.8, -8.2]} color="#eab308" />

        {/* ── POWER FX PER BEAT ─────────────────────────── */}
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
          <PowerAura position={[0, 2.8, -6.2]} color="#f8fafc" radius={lerp(1.2, 2.2, t)} />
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
