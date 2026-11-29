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
import cuesData from '../data/truth-grow-cues.json';
import {RobloxTown, type TownMood} from '../scene/RobloxTown';
import {RobloxSeedCharacter} from '../components/RobloxSeedCharacter';
import {ShortsHUD, type CaptionCue} from '../components/ShortsHUD';
import {PowerAura} from '../components/Superpower16Props';
import {
  BrokenVaseProp,
  DoorframeProp,
  GrowthPopRing,
  MayorPodium,
  TruthOverlayHUD,
} from '../components/TruthGrowProps';

export const TRUTH_GROW_DURATION = cuesData.durationInFrames;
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

export const TruthGrowShort: React.FC = () => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();

  const shotIdx = getBeatIndex(frame);
  const beat = BEATS[shotIdx];
  const beatSpan = Math.max(1, beat.endFrame - beat.startFrame);
  const beatFrame = frame - beat.startFrame;
  const t = Math.max(0, Math.min(1, beatFrame / beatSpan));

  const townMood: TownMood =
    shotIdx === 11 || shotIdx === 12 ? 'alert' :
    shotIdx >= 14 ? 'night' : 'day';

  // Eli's height scale & HUD label
  const eliScale =
    shotIdx <= 6 ? 1.0 :
    shotIdx === 7 ? lerp(1.0, 1.08, t) :
    shotIdx === 8 ? lerp(1.08, 1.22, t) :
    shotIdx === 9 ? lerp(1.22, 1.42, t) :
    shotIdx === 10 ? lerp(1.42, 1.72, t) :
    shotIdx <= 12 ? 1.72 :
    shotIdx === 13 ? lerp(1.72, 1.98, t) :
    lerp(1.98, 2.2, shotIdx === 14 ? t : 1);

  const heightLabel =
    shotIdx <= 6 ? `5'6"` :
    shotIdx === 7 ? `5'8"` :
    shotIdx === 8 ? `6'0"` :
    shotIdx === 9 ? `7'0"` :
    shotIdx <= 11 ? `9'0"` :
    shotIdx === 12 ? `MAYOR 2'0"` :
    shotIdx === 13 ? `11'0"` : `12'0"`;

  // Mayor scale: 5'2" (0.92) until beat 12, then shrinks to 2'0" (0.42)
  const mayorScale =
    shotIdx < 12 ? 0.92 :
    shotIdx === 12 ? lerp(0.92, 0.42, t) : 0.42;

  // ── Camera per beat (gentle lerp, pulled back to show surroundings + height) ──
  let cam: ShotCamera;
  switch (shotIdx) {
    case 0: // Hook 1: Wide town plaza + rule sign
      cam = {pos: [lerp(-1.5, 1.5, t), 5.2, lerp(8.5, 6.8, t)], lookAt: [0, 3.6, -7.0], fov: 52};
      break;
    case 1: // Hook 2: Nervous short crowd
      cam = {pos: [lerp(1.5, -1.2, t), 4.8, lerp(6.0, 4.5, t)], lookAt: [0, 3.4, -6.5], fov: 50};
      break;
    case 2: // World 1: Leo & broken vase + Mom
      cam = {pos: [lerp(-1.2, 0.8, t), 4.6, lerp(4.8, 3.2, t)], lookAt: [0, 3.6, -6.2], fov: 48};
      break;
    case 3: // World 2: Sister hits doorframe
      cam = {pos: [lerp(1.2, -0.6, t), 4.8, lerp(5.2, 3.5, t)], lookAt: [0, 4.0, -6.2], fov: 50};
      break;
    case 4: // World 3: Short Mayor at podium
      cam = {pos: [lerp(-0.8, 0.8, t), 4.2, lerp(4.0, 2.6, t)], lookAt: [0, 3.3, -6.2], fov: 46};
      break;
    case 5: // Stakes 1: Schoolmates silent
      cam = {pos: [lerp(-1.5, 1.5, t), 4.9, lerp(6.8, 5.2, t)], lookAt: [0, 3.6, -6.8], fov: 52};
      break;
    case 6: // Stakes 2: Eli stands up
      cam = {pos: [lerp(0.8, -0.5, t), 4.4, lerp(3.5, 2.0, t)], lookAt: [0, 3.8, -6.2], fov: 46};
      break;
    case 7: // Stakes 3: Eli grows to 5'8"
      cam = {pos: [lerp(-0.6, 0.6, t), 4.6, lerp(3.2, 1.8, t)], lookAt: [0, 4.1, -6.2], fov: 46};
      break;
    case 8: // Climax 1: Haircut comment -> 6'0"
      cam = {pos: [lerp(-1.2, 0.8, t), 4.8, lerp(4.8, 3.4, t)], lookAt: [0, 4.2, -6.2], fov: 50};
      break;
    case 9: // Climax 2: Cafeteria food -> 7'0"
      cam = {pos: [lerp(1.5, -1.0, t), 5.2, lerp(5.8, 4.2, t)], lookAt: [0, 4.6, -6.2], fov: 52};
      break;
    case 10: // Climax 3: Mayor's speech is boring -> 9'0"
      cam = {pos: [lerp(-1.5, 1.2, t), 5.8, lerp(7.5, 5.8, t)], lookAt: [0, 5.0, -6.4], fov: 54};
      break;
    case 11: // Twist 1: Mayor yells I NEVER LIE!
      cam = {pos: [lerp(0.6, -0.6, t), 4.0, lerp(3.8, 2.2, t)], lookAt: [0, 3.3, -6.2], fov: 46};
      break;
    case 12: // Twist 2: Mayor shrinks to 2'0"
      cam = {pos: [lerp(-0.8, 0.8, t), 3.6, lerp(4.5, 2.8, t)], lookAt: [0, 2.4, -6.2], fov: 48};
      break;
    case 13: // Twist 3: Crowd points & laughs, Eli 11'0"
      cam = {pos: [lerp(1.5, -1.5, t), 5.8, lerp(8.0, 6.2, t)], lookAt: [0, 4.8, -6.6], fov: 54};
      break;
    case 14: // Finale 1: 12 feet tall towering over town
      cam = {pos: [lerp(-1.2, 1.2, t), 6.4, lerp(9.0, 7.2, t)], lookAt: [0, 5.6, -6.2], fov: 54};
      break;
    case 15: // Finale 2: Wide hero shot
    default:
      cam = {pos: [lerp(0, -1.0, t), 6.2, lerp(9.5, 7.0, t)], lookAt: [0, 5.2, -6.5], fov: 54};
      break;
  }

  return (
    <AbsoluteFill style={{backgroundColor: '#000'}}>
      <Audio src={staticFile('audio/truth-grow.wav')} />

      <ThreeCanvas width={width} height={height} shadows="percentage">
        <CameraController pos={cam.pos} lookAt={cam.lookAt} fov={cam.fov} />
        <RobloxTown mood={townMood} hideSigns={true} showLawBillboard={false} />

        {/* ── SHOTS 0-1: HOOK (Rule & Nervous Crowd) ───── */}
        {shotIdx <= 1 && (
          <>
            <RobloxSeedCharacter
              outfit="Casual_GreyHoodie"
              hair="Black_Messy_Anime"
              face={shotIdx === 0 ? 'woah' : 'scared'}
              skinColor="#F2CCA8"
              pose="idle"
              position={[0, 0.2, -6.2]}
            />
            <RobloxSeedCharacter
              outfit="Street_Hoodie_Green"
              hair="Blonde"
              face="scared"
              skinColor="#E6B891"
              pose="idle"
              position={[-3.4, 0.2, -6.8]}
              rotation={[0, 0.35, 0]}
            />
            <RobloxSeedCharacter
              outfit="School_Cardigan"
              hair="Cute_Girl"
              face="confused"
              skinColor="#F2CCA8"
              pose="idle"
              position={[3.4, 0.2, -6.8]}
              rotation={[0, -0.35, 0]}
            />
          </>
        )}

        {/* ── SHOT 2: WORLD 1 (Leo & Broken Vase + Mom) ── */}
        {shotIdx === 2 && (
          <>
            <group position={[-1.0, 0.2, -6.2]} scale={[1, lerp(1.0, 1.15, t), 1]}>
              <RobloxSeedCharacter
                outfit="Casual_Bacon_Jacket"
                hair="Bacon_Brown"
                face="scared"
                skinColor="#E6B891"
                pose="talk"
                position={[0, 0, 0]}
                rotation={[0, 0.3, 0]}
              />
            </group>
            <BrokenVaseProp position={[-0.1, 0.2, -5.2]} />
            <GrowthPopRing position={[-1.0, 0.5, -6.2]} progress={t} color="#22c55e" />
            <RobloxSeedCharacter
              outfit="Doctor_LabCoat"
              hair="Blonde_Bob"
              face="shocked"
              skinColor="#F5DEC9"
              pose="point"
              position={[2.2, 0.2, -6.2]}
              rotation={[0, -0.35, 0]}
            />
          </>
        )}

        {/* ── SHOT 3: WORLD 2 (Sister hits doorframe) ──── */}
        {shotIdx === 3 && (
          <>
            <DoorframeProp position={[0, 0.2, -6.2]} />
            <group position={[0, 0.2, -6.0]} scale={[1, 1.28, 1]}>
              <RobloxSeedCharacter
                outfit="School_Cardigan"
                hair="Cute_Girl"
                face="ohMy"
                skinColor="#F2CCA8"
                pose="shocked"
                position={[0, 0, 0]}
              />
            </group>
            <PowerAura position={[0, 3.8, -6.0]} color="#4ade80" radius={1.6} />
          </>
        )}

        {/* ── SHOT 4: WORLD 3 (Short Mayor at podium) ──── */}
        {shotIdx === 4 && (
          <>
            <MayorPodium position={[0, 0.2, -5.4]} />
            <group position={[0, 0.2, -6.3]} scale={[1, 0.88, 1]}>
              <RobloxSeedCharacter
                outfit="Mayor_Tuxedo"
                hair="Bacon_Brown"
                face="smug"
                skinColor="#E6B891"
                pose="talk"
                position={[0, 0, 0]}
              />
            </group>
            <RobloxSeedCharacter
              outfit="Worker_HiVis"
              hair="Blonde"
              face="hmph"
              skinColor="#E6B891"
              pose="idle"
              position={[-3.2, 0.2, -6.8]}
              rotation={[0, 0.4, 0]}
            />
          </>
        )}

        {/* ── SHOTS 5-7: STAKES (School truth moment) ──── */}
        {shotIdx >= 5 && shotIdx <= 7 && (
          <>
            <group position={[0, 0.2, -6.2]} scale={[1, eliScale, 1]}>
              <RobloxSeedCharacter
                outfit="Casual_GreyHoodie"
                hair="Black_Messy_Anime"
                face={shotIdx === 5 ? 'scared' : shotIdx === 6 ? 'woah' : 'bigSmile'}
                skinColor="#F2CCA8"
                pose={shotIdx === 7 ? 'point' : 'idle'}
                position={[0, 0, 0]}
              />
            </group>
            {shotIdx === 7 && (
              <GrowthPopRing position={[0, 0.6, -6.2]} progress={t} color="#22c55e" />
            )}
            <RobloxSeedCharacter
              outfit="Teacher_Suspenders"
              hair="Blonde_Bob"
              face={shotIdx === 7 ? 'shocked' : 'hmph'}
              skinColor="#F5DEC9"
              pose={shotIdx === 5 ? 'point' : 'idle'}
              position={[-3.4, 0.2, -6.4]}
              rotation={[0, 0.4, 0]}
            />
            <RobloxSeedCharacter
              outfit="Street_Hoodie_Green"
              hair="Blonde"
              face="scared"
              skinColor="#E6B891"
              pose="idle"
              position={[3.4, 0.2, -6.6]}
              rotation={[0, -0.4, 0]}
            />
          </>
        )}

        {/* ── SHOTS 8-10: CLIMAX (Eli keeps growing!) ──── */}
        {shotIdx >= 8 && shotIdx <= 10 && (
          <>
            <group position={[0, 0.2, -6.2]} scale={[1, eliScale, 1]}>
              <RobloxSeedCharacter
                outfit="Casual_GreyHoodie"
                hair="Black_Messy_Anime"
                face="smug"
                skinColor="#F2CCA8"
                pose="point"
                position={[0, 0, 0]}
              />
            </group>
            <GrowthPopRing position={[0, 0.8, -6.2]} progress={t} color="#4ade80" />
            <RobloxSeedCharacter
              outfit="Street_Hoodie_Green"
              hair="Blonde"
              face={shotIdx === 8 ? 'hmph' : 'shocked'}
              skinColor="#E6B891"
              pose="shocked"
              position={[-3.6, 0.2, -6.5]}
              rotation={[0, 0.45, 0]}
            />
            <RobloxSeedCharacter
              outfit="School_Cardigan"
              hair="Cute_Girl"
              face="ohMy"
              skinColor="#F2CCA8"
              pose="shocked"
              position={[3.6, 0.2, -6.5]}
              rotation={[0, -0.45, 0]}
            />
          </>
        )}

        {/* ── SHOTS 11-12: TWIST (Mayor lies & shrinks) ── */}
        {(shotIdx === 11 || shotIdx === 12) && (
          <>
            <MayorPodium position={[0, 0.2, -5.2]} />
            <group position={[0, 0.2, -6.2]} scale={[mayorScale, mayorScale, mayorScale]}>
              <RobloxSeedCharacter
                outfit="Mayor_Tuxedo"
                hair="Bacon_Brown"
                face={shotIdx === 11 ? 'hmph' : 'shocked'}
                skinColor="#E6B891"
                pose={shotIdx === 11 ? 'point' : 'shocked'}
                position={[0, 0, 0]}
              />
            </group>
            {shotIdx === 12 && (
              <GrowthPopRing position={[0, 0.4, -6.2]} progress={t} color="#ef4444" />
            )}
            <RobloxSeedCharacter
              outfit="Street_Hoodie_Green"
              hair="Blonde"
              face={shotIdx === 12 ? 'laugh' : 'shocked'}
              skinColor="#E6B891"
              pose="idle"
              position={[-3.4, 0.2, -6.8]}
              rotation={[0, 0.4, 0]}
            />
          </>
        )}

        {/* ── SHOTS 13-15: FINALE (12ft Eli & crowd) ──── */}
        {shotIdx >= 13 && (
          <>
            <group position={[0, 0.2, -6.2]} scale={[1.25, eliScale, 1.25]}>
              <RobloxSeedCharacter
                outfit="Casual_GreyHoodie"
                hair="Black_Messy_Anime"
                face="smug"
                skinColor="#F2CCA8"
                pose={shotIdx === 13 ? 'point' : 'idle'}
                position={[0, 0, 0]}
              />
            </group>
            <PowerAura position={[0, 4.8, -6.2]} color="#4ade80" radius={2.8} />
            <RobloxSeedCharacter
              outfit="Street_Hoodie_Green"
              hair="Blonde"
              face="laugh"
              skinColor="#E6B891"
              pose="wave"
              position={[-4.0, 0.2, -6.8]}
              rotation={[0, 0.45, 0]}
            />
            <RobloxSeedCharacter
              outfit="School_Cardigan"
              hair="Cute_Girl"
              face="ohMy"
              skinColor="#F2CCA8"
              pose="shocked"
              position={[4.0, 0.2, -6.8]}
              rotation={[0, -0.45, 0]}
            />
          </>
        )}
      </ThreeCanvas>

      <TruthOverlayHUD shotIdx={shotIdx} beatFrame={beatFrame} heightLabel={heightLabel} />
      <ShortsHUD captions={CAPTIONS} />
    </AbsoluteFill>
  );
};
