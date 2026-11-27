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
import cuesData from '../data/superpower-town-cues.json';
import {RobloxTown, type TownMood} from '../scene/RobloxTown';
import {RobloxSeedCharacter} from '../components/RobloxSeedCharacter';
import {ShortsHUD, type CaptionCue} from '../components/ShortsHUD';
import {
  BakerFireballProp,
  BentSpoonProp,
  FloatingTruckProp,
  LightningTrailProp,
  PickleJarProp,
  RogueMetalRobotProp,
  TownScannerArchProp,
} from '../components/SuperpowerProps';

export const SUPERPOWER_TOWN_DURATION = cuesData.durationInFrames;
const CAPTIONS = cuesData.captions as CaptionCue[];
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

export const SuperpowerTownShort: React.FC = () => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();

  const shotIdx = getBeatIndex(frame);
  const beat = BEATS[shotIdx];
  const span = Math.max(1, beat.endFrame - beat.startFrame);
  const t = Math.max(0, Math.min(1, (frame - beat.startFrame) / span));

  const townMood: TownMood =
    shotIdx >= 8 && shotIdx <= 12 ? 'alert' : 'day';

  let cam: ShotCamera = {pos: [0, 4.8, 7.6], lookAt: [0, 3.0, -7.0], fov: 48};

  switch (shotIdx) {
    case 0: // Hook 1: Wide town plaza with Scanner Arch
      cam = {
        pos: [lerp(-1.5, 1.5, t), 5.2, lerp(7.8, 6.2, t)],
        lookAt: [0, 3.1, -7.5],
        fov: 48,
      };
      break;
    case 1: // Hook 2: Active speaker -> Mayor close-up
      cam = {
        pos: [lerp(0.6, -0.4, t), 3.9, lerp(-3.6, -4.4, t)],
        lookAt: [0, 3.55, -10.5],
        fov: 44,
      };
      break;
    case 2: // World 1: Leo lifts floating truck with one finger
      cam = {
        pos: [lerp(-2.2, 1.4, t), 4.0, lerp(3.4, 2.2, t)],
        lookAt: [0.2, 3.8, -6.0],
        fov: 48,
      };
      break;
    case 3: // World 2: Maya super-speed + lightning trail
      cam = {
        pos: [lerp(-3.5, 3.5, t), 4.2, 3.2],
        lookAt: [lerp(-4.5, 4.5, t), 3.6, -5.8],
        fov: 50,
      };
      break;
    case 4: // World 3: Baker shoots fireballs
      cam = {
        pos: [lerp(2.4, 1.2, t), 4.2, lerp(1.8, 0.8, t)],
        lookAt: [1.3, 3.6, -6.5],
        fov: 48,
      };
      break;
    case 5: // Stakes 1: Me bending ONE tiny metal spoon
      cam = {
        pos: [lerp(0.5, -0.3, t), 3.7, lerp(1.2, 0.4, t)],
        lookAt: [0.1, 3.2, -5.6],
        fov: 44,
      };
      break;
    case 6: // Stakes 2: Active speaker -> Leo close-up laughing/pointing
      cam = {
        pos: [lerp(-3.0, -3.5, t), 3.8, lerp(0.8, 0.1, t)],
        lookAt: [-3.6, 3.5, -6.2],
        fov: 44,
      };
      break;
    case 7: // Stakes 3: Active speaker -> Me close-up defending himself
      cam = {
        pos: [lerp(0.4, -0.3, t), 3.8, lerp(0.9, 0.2, t)],
        lookAt: [0, 3.55, -5.8],
        fov: 44,
      };
      break;
    case 8: // Climax 1: Giant rogue metal robot crashes City Hall
      cam = {
        pos: [lerp(-2.0, 2.0, t), lerp(4.2, 5.5, t), lerp(5.5, 4.2, t)],
        lookAt: [0, 4.2, -11.5],
        fov: 50,
      };
      break;
    case 9: // Climax 2: Active speaker -> Mayor panicked close-up
      cam = {
        pos: [lerp(-3.8, -4.4, t), 3.8, lerp(-0.5, -1.2, t)],
        lookAt: [-4.5, 3.55, -7.2],
        fov: 44,
      };
      break;
    case 10: // Twist 1: Leo & Maya bounce off; Me realizes it's ALL METAL
      cam = {
        pos: [lerp(0, 0.8, t), 4.2, lerp(6.8, 4.8, t)],
        lookAt: [0, 3.4, -8.5],
        fov: 50,
      };
      break;
    case 11: // Twist 2: Active speaker -> Me close-up realization
      cam = {
        pos: [lerp(-0.5, 0.4, t), 3.8, lerp(2.4, 1.6, t)],
        lookAt: [0, 3.55, -4.5],
        fov: 44,
      };
      break;
    case 12: // Finale 1: Me twists giant robot into a shiny metal pretzel
      cam = {
        pos: [lerp(-2.4, 2.2, t), 4.4, lerp(4.8, 3.4, t)],
        lookAt: [0, 3.8, -9.8],
        fov: 50,
      };
      break;
    case 13: // Finale 2: Mayor begs Me to open pickle jar
    default:
      cam = {
        pos: [lerp(-1.2, 1.0, t), 3.8, lerp(3.2, 2.2, t)],
        lookAt: [0.2, 3.2, -5.8],
        fov: 46,
      };
      break;
  }

  const mayaRunX = lerp(-5.5, 5.5, t);
  const spoonBend = shotIdx === 5 ? 0.35 + Math.sin(frame * 0.25) * 0.45 : 0.7;
  const robotPretzel = shotIdx === 12 ? t : shotIdx > 12 ? 1 : 0;

  return (
    <AbsoluteFill style={{backgroundColor: '#000'}}>
      <Audio src={staticFile('audio/superpower-town.wav')} />
      <ThreeCanvas width={width} height={height} shadows="percentage">
        <CameraController pos={cam.pos} lookAt={cam.lookAt} fov={cam.fov} />
        <RobloxTown mood={townMood} hideSigns={true} showLawBillboard={false} />

        {/* SHOTS 0-1: HOOK (Plaza + Mayor + Scanner Arch) */}
        {shotIdx <= 1 && (
          <>
            <TownScannerArchProp
              position={[0, 0.2, -8.2]}
              alertColor={shotIdx === 1 ? '#ef4444' : '#22d3ee'}
            />
            <RobloxSeedCharacter
              outfit="Mayor_Tuxedo"
              hair="Brown_Floof"
              face={shotIdx === 1 ? 'smug' : 'happy'}
              skinColor="#F5DEC9"
              pose={shotIdx === 1 ? 'talk' : 'wave'}
              position={[0, 0.2, -10.5]}
              rotation={[0, 0, 0]}
            />
            <RobloxSeedCharacter
              outfit="Street_Hoodie_Green"
              hair="Black_Messy_Anime"
              face="happy"
              skinColor="#F2CCA8"
              pose="idle"
              position={[-4.2, 0.2, -6.2]}
              rotation={[0, 0.3, 0]}
            />
            <RobloxSeedCharacter
              outfit="Pilot_Captain"
              hair="Blonde"
              face="yeah"
              skinColor="#E6B891"
              pose="idle"
              position={[4.2, 0.2, -6.2]}
              rotation={[0, -0.3, 0]}
            />
          </>
        )}

        {/* SHOT 2: WORLD 1 (Leo lifts truck with one finger) */}
        {shotIdx === 2 && (
          <>
            <RobloxSeedCharacter
              outfit="Worker_HiVis"
              hair="Blonde"
              face="smug"
              skinColor="#E6B891"
              pose="point"
              position={[0, 0.2, -6.0]}
              rotation={[0, 0.15, 0]}
            />
            <FloatingTruckProp position={[0.6, 4.4, -6.2]} rotation={[0.08, 0.4, -0.05]} />
          </>
        )}

        {/* SHOT 3: WORLD 2 (Maya super-speed lightning run) */}
        {shotIdx === 3 && (
          <>
            <RobloxSeedCharacter
              outfit="School_Blazer_Girl"
              hair="Cute_Girl"
              face="bigSmile"
              skinColor="#F5DEC9"
              pose="run"
              position={[mayaRunX, 0.2, -5.8]}
              rotation={[0, Math.PI / 2, 0]}
            />
            <LightningTrailProp position={[mayaRunX - 1.4, 0.2, -5.8]} count={4} />
          </>
        )}

        {/* SHOT 4: WORLD 3 (Baker shoots fireballs to toast bread) */}
        {shotIdx === 4 && (
          <>
            <RobloxSeedCharacter
              outfit="Chef_Checkered"
              hair="Bacon_Brown"
              face="laugh"
              skinColor="#F2CCA8"
              pose="point"
              position={[2.2, 0.2, -6.5]}
              rotation={[0, -0.45, 0]}
            />
            <BakerFireballProp position={[0.2, 0.2, -6.5]} />
          </>
        )}

        {/* SHOTS 5-7: STAKES (Me with tiny spoon vs Leo) */}
        {shotIdx >= 5 && shotIdx <= 7 && (
          <>
            <RobloxSeedCharacter
              outfit="Casual_GreyHoodie"
              hair="Black_Messy_Anime"
              face={shotIdx === 7 ? 'hmph' : 'tired'}
              skinColor="#F2CCA8"
              pose={shotIdx === 7 ? 'talk' : 'idle'}
              position={[0, 0.2, -5.8]}
              rotation={[0, shotIdx === 7 ? -0.25 : 0.1, 0]}
            />
            <BentSpoonProp position={[0.55, 2.35, -4.95]} bendAmount={spoonBend} />
            <RobloxSeedCharacter
              outfit="Worker_HiVis"
              hair="Blonde"
              face="laugh"
              skinColor="#E6B891"
              pose={shotIdx === 6 ? 'point' : 'idle'}
              position={[-3.6, 0.2, -6.2]}
              rotation={[0, 0.5, 0]}
            />
          </>
        )}

        {/* SHOTS 8-12: CLIMAX & TWIST (Rogue Titanium Robot vs Me) */}
        {shotIdx >= 8 && shotIdx <= 12 && (
          <>
            <RogueMetalRobotProp
              position={[0, 0.2, -11.5]}
              pretzelProgress={robotPretzel}
            />
            <RobloxSeedCharacter
              outfit="Mayor_Tuxedo"
              hair="Brown_Floof"
              face="scared"
              skinColor="#F5DEC9"
              pose="shocked"
              position={[-4.5, 0.2, -7.2]}
              rotation={[0, 0.35, 0]}
            />
            {shotIdx >= 10 && (
              <>
                <RobloxSeedCharacter
                  outfit="Worker_HiVis"
                  hair="Blonde"
                  face="shocked"
                  skinColor="#E6B891"
                  pose="shocked"
                  position={[3.8, 0.2, -8.5]}
                  rotation={[0, -0.4, 0]}
                />
                <RobloxSeedCharacter
                  outfit="School_Blazer_Girl"
                  hair="Cute_Girl"
                  face="ohMy"
                  skinColor="#F5DEC9"
                  pose="shocked"
                  position={[-3.8, 0.2, -8.8]}
                  rotation={[0, 0.4, 0]}
                />
              </>
            )}
            <RobloxSeedCharacter
              outfit="Casual_GreyHoodie"
              hair="Black_Messy_Anime"
              face={shotIdx >= 11 ? 'smug' : 'woah'}
              skinColor="#F2CCA8"
              pose={shotIdx >= 11 ? 'point' : 'shocked'}
              position={[0, 0.2, -4.5]}
              rotation={[0, shotIdx === 11 ? 0 : Math.PI, 0]}
            />
          </>
        )}

        {/* SHOT 13: FINALE (Mayor begs Me to open his pickle jar) */}
        {shotIdx === 13 && (
          <>
            <RobloxSeedCharacter
              outfit="Casual_GreyHoodie"
              hair="Black_Messy_Anime"
              face="smug"
              skinColor="#F2CCA8"
              pose="talk"
              position={[-1.8, 0.2, -5.8]}
              rotation={[0, 0.35, 0]}
            />
            <RobloxSeedCharacter
              outfit="Mayor_Tuxedo"
              hair="Brown_Floof"
              face="tired"
              skinColor="#F5DEC9"
              pose="wave"
              position={[2.2, 0.2, -6.0]}
              rotation={[0, -0.35, 0]}
            />
            <PickleJarProp position={[0.2, 1.8, -5.4]} lidOpen={t > 0.55} />
          </>
        )}
      </ThreeCanvas>

      {/* Clean word-by-word captions ONLY */}
      <ShortsHUD captions={CAPTIONS} />
    </AbsoluteFill>
  );
};
