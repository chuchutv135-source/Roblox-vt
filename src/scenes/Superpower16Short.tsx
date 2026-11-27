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
import cuesData from '../data/superpower-16-cues.json';
import {RobloxTown, type TownMood} from '../scene/RobloxTown';
import {RobloxSeedCharacter} from '../components/RobloxSeedCharacter';
import {ShortsHUD, type CaptionCue} from '../components/ShortsHUD';
import {RealTextureMaterial} from '../materials/robloxMaterials';
import {
  AbsorptionRing,
  CopyEffect,
  FloatingCheese,
  PowerAura,
  TelekinesisBall,
} from '../components/Superpower16Props';

export const SUPERPOWER_16_DURATION = cuesData.durationInFrames;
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
    if (frame <= BEATS[i].endFrame) {
      return i;
    }
  }
  return BEATS.length - 1;
}

const BedroomScene: React.FC<{shotIdx: number}> = ({shotIdx}) => (
  <group>
    <color attach="background" args={['#090d1a']} />
    <ambientLight intensity={0.75} color="#93c5fd" />
    <directionalLight position={[4, 9, 6]} intensity={1.1} color="#bfdbfe" castShadow />
    <pointLight position={[0, 6.2, -5.5]} intensity={1.6} color="#fde68a" distance={16} />

    {/* Floor */}
    <mesh position={[0, 0, -6]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[18, 18]} />
      <RealTextureMaterial surface="planks" color="#5c4033" repeat={[4, 4]} roughness={0.85} />
    </mesh>

    {/* Back wall */}
    <mesh position={[0, 5, -11.5]} receiveShadow>
      <boxGeometry args={[18, 10, 0.4]} />
      <RealTextureMaterial surface="concrete" color="#1e293b" repeat={[3, 2]} roughness={0.9} />
    </mesh>

    {/* Left wall */}
    <mesh position={[-7.5, 5, -6]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
      <boxGeometry args={[14, 10, 0.4]} />
      <RealTextureMaterial surface="concrete" color="#1e293b" repeat={[3, 2]} roughness={0.9} />
    </mesh>

    {/* Moonlit window on back wall */}
    <mesh position={[2.8, 5.5, -11.2]}>
      <boxGeometry args={[2.8, 2.6, 0.12]} />
      <meshStandardMaterial color="#60a5fa" emissive="#3b82f6" emissiveIntensity={0.9} />
    </mesh>

    {/* Bed */}
    <group position={[-2.2, 0.2, -8.5]}>
      <mesh position={[0, 0.55, 0]} castShadow receiveShadow>
        <boxGeometry args={[3.4, 1.1, 4.6]} />
        <RealTextureMaterial surface="wood" color="#4a3525" repeat={[2, 2]} />
      </mesh>
      <mesh position={[0, 1.25, 0]} castShadow>
        <boxGeometry args={[3.1, 0.45, 4.3]} />
        <RealTextureMaterial surface="fabric" color="#334155" repeat={[2, 2]} />
      </mesh>
      <mesh position={[0, 1.55, -1.5]}>
        <boxGeometry args={[2.2, 0.3, 0.9]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.9} />
      </mesh>
    </group>

    {/* Eli sitting/standing in bedroom (shots 5-6) */}
    {shotIdx <= 6 && (
      <RobloxSeedCharacter
        outfit="Casual_GreyHoodie"
        hair="Black_Messy_Anime"
        face={shotIdx === 6 ? 'scared' : 'tired'}
        skinColor="#F2CCA8"
        pose={shotIdx === 5 ? 'sit' : 'idle'}
        position={shotIdx === 5 ? [-2.2, 0.9, -7.2] : [0, 0.2, -6.2]}
        rotation={[0, 0.15, 0]}
      />
    )}

    {/* Shot 7: Mom & Dad */}
    {shotIdx === 7 && (
      <>
        <RobloxSeedCharacter
          outfit="Doctor_LabCoat"
          hair="Blonde_Bob"
          face="smug"
          skinColor="#F5DEC9"
          pose="point"
          position={[-2.4, 0.2, -6.4]}
          rotation={[0, 0.25, 0]}
        />
        <TelekinesisBall position={[-1.0, 3.8, -5.8]} color="#38bdf8" />
        <RobloxSeedCharacter
          outfit="Worker_HiVis"
          hair="Bacon_Brown"
          face="yeah"
          skinColor="#E6B891"
          pose="idle"
          position={[2.4, 0.2, -6.4]}
          rotation={[0, -0.25, 0]}
        />
      </>
    )}
  </group>
);

export const Superpower16Short: React.FC = () => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();

  const shotIdx = getBeatIndex(frame);
  const beat = BEATS[shotIdx];
  const span = Math.max(1, beat.endFrame - beat.startFrame);
  const t = Math.max(0, Math.min(1, (frame - beat.startFrame) / span));

  const isBedroom = shotIdx >= 5 && shotIdx <= 7;
  const townMood: TownMood =
    shotIdx >= 8 && shotIdx <= 10
      ? 'night'
      : shotIdx >= 11 && shotIdx <= 13
        ? 'alert'
        : 'day';

  let cam: ShotCamera = {pos: [0, 4.8, 6.0], lookAt: [0, 3.5, -6.5], fov: 48};

  switch (shotIdx) {
    case 0: // Hook 1: Wide plaza
      cam = {pos: [lerp(-1.5, 1.5, t), 5.0, lerp(6.8, 5.2, t)], lookAt: [0, 3.5, -7.2], fov: 50};
      break;
    case 1: // Hook 2: Medium power aura
      cam = {pos: [lerp(1.2, -1.0, t), 4.6, lerp(4.2, 2.8, t)], lookAt: [0, 3.8, -6.5], fov: 46};
      break;
    case 2: // World 1: Jake telekinesis
      cam = {pos: [lerp(-1.6, 0.8, t), 4.4, lerp(3.0, 1.8, t)], lookAt: [0, 3.9, -6.2], fov: 45};
      break;
    case 3: // World 2: Sister super speed
      cam = {pos: [lerp(-1.5, 1.5, t), 4.4, 4.2], lookAt: [lerp(-2.5, 2.5, t), 3.6, -6.0], fov: 50};
      break;
    case 4: // World 3: Dave + cheese
      cam = {pos: [lerp(1.0, -0.8, t), 4.4, lerp(2.8, 1.6, t)], lookAt: [0, 3.9, -6.0], fov: 44};
      break;
    case 5: // Stakes 1: Eli sitting on bed
      cam = {pos: [lerp(0.8, -0.4, t), 4.2, lerp(0.5, -0.8, t)], lookAt: [-2.2, 3.8, -7.2], fov: 46};
      break;
    case 6: // Stakes 2: Close-up worried Eli
      cam = {pos: [lerp(-0.4, 0.4, t), 4.4, lerp(-1.6, -2.2, t)], lookAt: [0, 4.4, -6.2], fov: 42};
      break;
    case 7: // Stakes 3: Mom & Dad
      cam = {pos: [lerp(-1.0, 1.0, t), 4.4, lerp(1.8, 0.6, t)], lookAt: [0, 3.8, -6.4], fov: 48};
      break;
    case 8: // Climax 1: Midnight buzz
      cam = {pos: [lerp(-1.2, 0.8, t), 4.5, lerp(3.2, 1.4, t)], lookAt: [0, 4.1, -6.2], fov: 46};
      break;
    case 9: // Climax 2: Nothing happens close-up
      cam = {pos: [lerp(0.6, -0.5, t), 4.4, lerp(-1.2, -1.8, t)], lookAt: [0, 4.4, -6.2], fov: 42};
      break;
    case 10: // Climax 3: Wide everyone watching
      cam = {pos: [lerp(0, 1.2, t), 4.8, lerp(6.2, 4.8, t)], lookAt: [0, 3.5, -7.0], fov: 52};
      break;
    case 11: // Twist 1: Jake gasps
      cam = {pos: [lerp(-2.5, -3.2, t), 4.5, lerp(-0.5, -1.4, t)], lookAt: [-3.6, 4.4, -6.5], fov: 42};
      break;
    case 12: // Twist 2: Absorbing Jake's telekinesis
      cam = {pos: [lerp(-1.8, 0.5, t), 4.6, lerp(2.8, 1.4, t)], lookAt: [-1.4, 3.8, -6.2], fov: 48};
      break;
    case 13: // Twist 3: Absorbing Sister + Dad
      cam = {pos: [lerp(1.5, -1.2, t), 4.7, lerp(4.2, 2.2, t)], lookAt: [0, 3.8, -6.5], fov: 50};
      break;
    case 14: // Finale 1: Close-up glowing Eli
      cam = {pos: [lerp(-0.5, 0.5, t), 4.3, lerp(-1.0, -1.8, t)], lookAt: [0, 4.4, -6.0], fov: 42};
      break;
    case 15: // Finale 2: Wide hero shot
    default:
      cam = {pos: [lerp(0, -1.0, t), 4.9, lerp(5.8, 3.8, t)], lookAt: [0, 3.6, -6.5], fov: 50};
      break;
  }

  const sisterRunX = lerp(-6.0, 6.0, t);

  return (
    <AbsoluteFill style={{backgroundColor: '#000'}}>
      <Audio src={staticFile('audio/superpower-16.wav')} />
      <ThreeCanvas width={width} height={height} shadows="percentage">
        <CameraController pos={cam.pos} lookAt={cam.lookAt} fov={cam.fov} />

        {isBedroom ? (
          <BedroomScene shotIdx={shotIdx} />
        ) : (
          <RobloxTown mood={townMood} hideSigns={true} showLawBillboard={false} />
        )}

        {/* SHOTS 0-1: HOOK */}
        {shotIdx <= 1 && (
          <>
            <RobloxSeedCharacter
              outfit="Casual_GreyHoodie"
              hair="Black_Messy_Anime"
              face="happy"
              skinColor="#F2CCA8"
              pose="idle"
              position={[0, 0.2, -6.2]}
            />
            <RobloxSeedCharacter
              outfit="Street_Hoodie_Green"
              hair="Blonde"
              face="yeah"
              skinColor="#E6B891"
              pose="wave"
              position={[-3.4, 0.2, -7.2]}
              rotation={[0, 0.3, 0]}
            />
            <RobloxSeedCharacter
              outfit="School_Cardigan"
              hair="Cute_Girl"
              face="bigSmile"
              skinColor="#F2CCA8"
              pose="talk"
              position={[3.4, 0.2, -7.2]}
              rotation={[0, -0.3, 0]}
            />
            {shotIdx === 1 && (
              <>
                <PowerAura position={[-3.4, 2.8, -7.2]} color="#38bdf8" radius={2.0} />
                <PowerAura position={[3.4, 2.8, -7.2]} color="#f472b6" radius={2.0} />
              </>
            )}
          </>
        )}

        {/* SHOT 2: WORLD 1 (Jake telekinesis) */}
        {shotIdx === 2 && (
          <>
            <RobloxSeedCharacter
              outfit="Street_Hoodie_Green"
              hair="Blonde"
              face="smug"
              skinColor="#E6B891"
              pose="point"
              position={[0, 0.2, -6.2]}
              rotation={[0, 0.15, 0]}
            />
            <TelekinesisBall position={[1.3, 4.0, -5.6]} color="#818cf8" />
          </>
        )}

        {/* SHOT 3: WORLD 2 (Sister super speed) */}
        {shotIdx === 3 && (
          <>
            <RobloxSeedCharacter
              outfit="School_Cardigan"
              hair="Cute_Girl"
              face="bigSmile"
              skinColor="#F2CCA8"
              pose="run"
              position={[sisterRunX, 0.2, -6.0]}
              rotation={[0, Math.PI / 2, 0]}
            />
            <PowerAura position={[sisterRunX - 0.6, 2.6, -6.0]} color="#f472b6" radius={1.6} />
          </>
        )}

        {/* SHOT 4: WORLD 3 (Dave controls cheese) */}
        {shotIdx === 4 && (
          <>
            <RobloxSeedCharacter
              outfit="Businessman_Suit"
              hair="Bacon_Brown"
              face="silly"
              skinColor="#E6B891"
              pose="point"
              position={[0, 0.2, -6.0]}
            />
            <FloatingCheese position={[0, 0.2, -6.0]} />
          </>
        )}

        {/* SHOTS 8-13: CLIMAX & TWIST */}
        {shotIdx >= 8 && shotIdx <= 13 && (
          <>
            <RobloxSeedCharacter
              outfit="Casual_GreyHoodie"
              hair="Black_Messy_Anime"
              face={
                shotIdx === 8
                  ? 'woah'
                  : shotIdx === 9 || shotIdx === 10
                    ? 'confused'
                    : 'shocked'
              }
              skinColor="#F2CCA8"
              pose={shotIdx === 9 || shotIdx >= 12 ? 'point' : 'idle'}
              position={[0, 0.2, -6.2]}
            />

            {shotIdx === 8 && (
              <PowerAura position={[0, 2.8, -6.2]} color="#38bdf8" radius={2.2} />
            )}

            {shotIdx >= 10 && (
              <>
                <RobloxSeedCharacter
                  outfit="Street_Hoodie_Green"
                  hair="Blonde"
                  face={shotIdx >= 11 ? 'shocked' : 'tired'}
                  skinColor="#E6B891"
                  pose={shotIdx >= 11 ? 'shocked' : 'idle'}
                  position={[-3.6, 0.2, -6.5]}
                  rotation={[0, 0.45, 0]}
                />
                <RobloxSeedCharacter
                  outfit="School_Cardigan"
                  hair="Cute_Girl"
                  face={shotIdx >= 12 ? 'ohMy' : 'neutral'}
                  skinColor="#F2CCA8"
                  pose="idle"
                  position={[3.6, 0.2, -6.5]}
                  rotation={[0, -0.45, 0]}
                />
                <RobloxSeedCharacter
                  outfit="Worker_HiVis"
                  hair="Bacon_Brown"
                  face={shotIdx >= 13 ? 'shocked' : 'hmph'}
                  skinColor="#E6B891"
                  pose="idle"
                  position={[2.4, 0.2, -8.5]}
                  rotation={[0, -0.25, 0]}
                />
              </>
            )}

            {shotIdx === 12 && (
              <>
                <CopyEffect from={[-3.6, 3.2, -6.5]} to={[0, 3.2, -6.2]} color="#818cf8" />
                <AbsorptionRing position={[0, 2.5, -6.2]} progress={t} color="#818cf8" />
                <PowerAura position={[0, 2.8, -6.2]} color="#818cf8" radius={2.1} />
              </>
            )}

            {shotIdx === 13 && (
              <>
                <CopyEffect from={[3.6, 3.2, -6.5]} to={[0, 3.2, -6.2]} color="#f472b6" />
                <CopyEffect from={[2.4, 3.2, -8.5]} to={[0, 3.2, -6.2]} color="#fb923c" />
                <AbsorptionRing position={[0, 2.5, -6.2]} progress={t} color="#a78bfa" />
                <PowerAura position={[0, 2.8, -6.2]} color="#c084fc" radius={2.6} />
              </>
            )}
          </>
        )}

        {/* SHOTS 14-15: FINALE */}
        {shotIdx >= 14 && (
          <>
            <RobloxSeedCharacter
              outfit="Casual_GreyHoodie"
              hair="Black_Messy_Anime"
              face="smug"
              skinColor="#F2CCA8"
              pose="point"
              position={[0, 0.2, -6.0]}
            />
            <PowerAura position={[0, 2.9, -6.0]} color="#a855f7" radius={2.7} />
            <TelekinesisBall position={[-1.4, 4.2, -5.6]} color="#38bdf8" />
            {shotIdx === 15 && (
              <>
                <RobloxSeedCharacter
                  outfit="Street_Hoodie_Green"
                  hair="Blonde"
                  face="woah"
                  skinColor="#E6B891"
                  pose="shocked"
                  position={[-3.8, 0.2, -7.0]}
                  rotation={[0, 0.45, 0]}
                />
                <RobloxSeedCharacter
                  outfit="School_Cardigan"
                  hair="Cute_Girl"
                  face="ohMy"
                  skinColor="#F2CCA8"
                  pose="shocked"
                  position={[3.8, 0.2, -7.0]}
                  rotation={[0, -0.45, 0]}
                />
              </>
            )}
          </>
        )}
      </ThreeCanvas>

      <ShortsHUD captions={CAPTIONS} />
    </AbsoluteFill>
  );
};
