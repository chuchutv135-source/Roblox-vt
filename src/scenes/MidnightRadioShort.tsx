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
import cuesData from '../data/midnight-radio-cues.json';
import {RobloxTown, type TownMood} from '../scene/RobloxTown';
import {KitchenCellarRoom} from '../locations/KitchenCellarRoom';
import {RobloxSeedCharacter} from '../components/RobloxSeedCharacter';
import {
  PorchLightProp,
  SmashedRadioProp,
  VintageRadioProp,
  WristRopeProp,
} from '../components/MidnightRadioProps';

export const MIDNIGHT_RADIO_DURATION = cuesData.durationInFrames;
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

export const MidnightRadioShort: React.FC = () => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();

  const shotIdx = getBeatIndex(frame);
  const beat = BEATS[shotIdx];
  const span = Math.max(1, beat.endFrame - beat.startFrame);
  const t = Math.max(0, Math.min(1, (frame - beat.startFrame) / span));

  const isKitchen = shotIdx === 1 || shotIdx === 2 || shotIdx === 7 || shotIdx >= 16;
  const isCellar = shotIdx >= 8 && shotIdx <= 13;
  const isTown = !isKitchen && !isCellar;
  const townMood: TownMood = shotIdx >= 14 ? 'day' : 'night';

  let cam: ShotCamera = {pos: [0, 4.2, 5.5], lookAt: [0, 2.8, -6.5], fov: 46};

  switch (shotIdx) {
    case 0: // Town at midnight — wide establishing shot, characters visible head-to-toe
      cam = {pos: [lerp(-2.0, 2.0, t), 5.5, lerp(9.0, 7.0, t)], lookAt: [0, 3.0, -6.4], fov: 55};
      break;
    case 1: // Kitchen table — wide, both Eli & Leo visible from head to table
      cam = {pos: [lerp(-1.5, 1.5, t), 5.0, lerp(5.0, 3.5, t)], lookAt: [0, 3.5, -7.5], fov: 55};
      break;
    case 2: // Kitchen table — medium shot, faces + upper body
      cam = {pos: [lerp(1.0, -1.0, t), 4.5, lerp(3.5, 2.5, t)], lookAt: [0, 4.0, -7.5], fov: 50};
      break;
    case 3: // Mr. Hale — smashed radio on floor, Hale standing behind
      cam = {pos: [lerp(-1.5, 1.0, t), 5.0, lerp(5.0, 3.5, t)], lookAt: [0, 3.5, -6.0], fov: 54};
      break;
    case 4: // Porch — Leo waving, porch light glowing
      cam = {pos: [lerp(2.0, -0.5, t), 5.0, lerp(5.5, 4.0, t)], lookAt: [0, 3.5, -6.2], fov: 54};
      break;
    case 5: // Empty town night street — wide cinematic sweep
      cam = {pos: [lerp(-4.0, 4.0, t), 7.0, lerp(10.0, 7.5, t)], lookAt: [0, 3.0, -10.0], fov: 58};
      break;
    case 6: // Eli & Leo close-up — faces + forehead scars visible
      cam = {pos: [lerp(-0.5, 0.5, t), 5.0, lerp(4.5, 3.5, t)], lookAt: [0, 4.5, -6.0], fov: 46};
      break;
    case 7: // Radio close-up — vintage radio on table, glowing dials
      cam = {pos: [lerp(0.3, -0.3, t), 3.8, lerp(-2.5, -3.0, t)], lookAt: [0, 2.8, -6.4], fov: 42};
      break;
    case 8: // Cellar — both brothers with rope around wrists
      cam = {pos: [lerp(-1.5, 1.5, t), 5.5, lerp(5.5, 4.0, t)], lookAt: [0, 3.5, -6.2], fov: 54};
      break;
    case 9: // Cellar door + heavy shelf barricading it
      cam = {pos: [lerp(1.0, 2.5, t), 5.0, lerp(0.5, -1.5, t)], lookAt: [4.2, 3.0, -9.8], fov: 52};
      break;
    case 10: // Cellar — 2am-3am, Leo fading, both brothers huddled
      cam = {pos: [lerp(-1.0, 1.0, t), 5.0, lerp(5.0, 3.5, t)], lookAt: [0.3, 3.5, -6.2], fov: 54};
      break;
    case 11: // Leo smiling — medium shot on Leo's face
      cam = {pos: [lerp(0.5, 0.0, t), 5.0, lerp(3.0, 2.0, t)], lookAt: [1.5, 4.5, -6.2], fov: 44};
      break;
    case 12: // Eli begging — medium shot on Eli's face
      cam = {pos: [lerp(-0.5, 0.0, t), 5.0, lerp(3.0, 2.0, t)], lookAt: [-1.5, 4.5, -6.2], fov: 44};
      break;
    case 13: // Sunrise — Eli alone, knotted rope dropped on floor
      cam = {pos: [lerp(1.0, -0.5, t), 5.0, lerp(5.0, 3.5, t)], lookAt: [-0.5, 3.0, -6.1], fov: 54};
      break;
    case 14: // Golden daylight — Leo calling from above
      cam = {pos: [lerp(-1.0, 1.0, t), 5.5, lerp(5.5, 4.0, t)], lookAt: [0, 4.0, -6.2], fov: 50};
      break;
    case 15: // Sunny town realization — Eli shocked in street
      cam = {pos: [lerp(3.0, -3.0, t), 7.0, lerp(10.0, 7.5, t)], lookAt: [0, 3.5, -8.5], fov: 56};
      break;
    case 16: // Next midnight — Eli alone at kitchen table
      cam = {pos: [lerp(-1.0, 0.5, t), 5.0, lerp(5.0, 3.5, t)], lookAt: [-0.5, 3.5, -7.5], fov: 54};
      break;
    case 17: // Radio reads "Eli Carter" — close on glowing radio
      cam = {pos: [lerp(0.3, -0.3, t), 3.8, lerp(-2.5, -3.0, t)], lookAt: [0, 2.8, -6.4], fov: 42};
      break;
    case 18: // Eli unties rope — slow pull back
    default:
      cam = {pos: [lerp(-0.5, -1.5, t), lerp(5.0, 6.0, t), lerp(3.5, 5.5, t)], lookAt: [-0.5, 3.5, -7.5], fov: 52};
      break;
  }

  return (
    <AbsoluteFill style={{backgroundColor: '#000'}}>
      <Audio src={staticFile('audio/midnight-radio.wav')} />
      <ThreeCanvas width={width} height={height} shadows="percentage">
        <CameraController pos={cam.pos} lookAt={cam.lookAt} fov={cam.fov} />

        {isTown && <RobloxTown mood={townMood} hideSigns={true} showLawBillboard={false} />}
        {isKitchen && <KitchenCellarRoom mode="kitchen" radioActive={true} />}
        {isCellar && <KitchenCellarRoom mode="cellar" sunrise={shotIdx === 13} />}

        {/* SHOT 0: Midnight Town + Radio */}
        {shotIdx === 0 && (
          <>
            <VintageRadioProp position={[0, 0.2, -6.4]} active={true} />
            <RobloxSeedCharacter
              outfit="Casual_GreyHoodie"
              hair="Black_Messy_Anime"
              face="scared"
              skinColor="#F2CCA8"
              pose="idle"
              position={[-1.7, 0.2, -6.4]}
              rotation={[0, 0.3, 0]}
            />
            <RobloxSeedCharacter
              outfit="School_Cardigan"
              hair="Brown_Floof"
              face="tired"
              skinColor="#F2CCA8"
              pose="idle"
              position={[1.7, 0.2, -6.4]}
              rotation={[0, -0.3, 0]}
            />
          </>
        )}

        {/* SHOTS 1-2: Kitchen Table at 11:59 */}
        {(shotIdx === 1 || shotIdx === 2) && (
          <>
            <RobloxSeedCharacter
              outfit="Casual_GreyHoodie"
              hair="Black_Messy_Anime"
              face="tired"
              skinColor="#F2CCA8"
              pose="sit"
              position={[-1.5, 0.15, -7.7]}
              rotation={[0, 0.25, 0]}
            />
            <RobloxSeedCharacter
              outfit="School_Cardigan"
              hair="Brown_Floof"
              face="calmSmile"
              skinColor="#F2CCA8"
              pose="sit"
              position={[1.5, 0.15, -7.7]}
              rotation={[0, -0.25, 0]}
            />
          </>
        )}

        {/* SHOT 3: Mr. Hale smashed radio */}
        {shotIdx === 3 && (
          <>
            <SmashedRadioProp position={[0.7, 0.2, -5.8]} />
            {t < 0.7 && (
              <RobloxSeedCharacter
                outfit="Businessman_Suit"
                hair="Bacon_Brown"
                face="angry"
                skinColor="#E6B891"
                pose="shocked"
                position={[-0.9, 0.2, -6.2]}
                rotation={[0, 0.25, 0]}
              />
            )}
          </>
        )}

        {/* SHOT 4: Porch light on for Mom */}
        {shotIdx === 4 && (
          <>
            <PorchLightProp position={[1.8, 3.6, -6.8]} />
            <RobloxSeedCharacter
              outfit="School_Cardigan"
              hair="Brown_Floof"
              face="calmSmile"
              skinColor="#F2CCA8"
              pose="wave"
              position={[-1.1, 0.2, -6.0]}
              rotation={[0, 0.2, 0]}
            />
            <RobloxSeedCharacter
              outfit="Casual_GreyHoodie"
              hair="Black_Messy_Anime"
              face="tired"
              skinColor="#F2CCA8"
              pose="idle"
              position={[1.2, 0.2, -6.4]}
              rotation={[0, -0.25, 0]}
            />
          </>
        )}

        {/* SHOT 6: Eli & Leo forehead scars */}
        {shotIdx === 6 && (
          <>
            <RobloxSeedCharacter
              outfit="Casual_GreyHoodie"
              hair="Black_Messy_Anime"
              face="confused"
              skinColor="#F2CCA8"
              pose="idle"
              position={[-1.2, 0.2, -6.0]}
              rotation={[0, 0.18, 0]}
            />
            <RobloxSeedCharacter
              outfit="School_Cardigan"
              hair="Brown_Floof"
              face="simple"
              skinColor="#F2CCA8"
              pose="talk"
              position={[1.2, 0.2, -6.0]}
              rotation={[0, -0.18, 0]}
            />
          </>
        )}

        {/* SHOTS 8-12: Cellar with knotted wrist rope */}
        {shotIdx >= 8 && shotIdx <= 12 && (
          <>
            <RobloxSeedCharacter
              outfit="Casual_GreyHoodie"
              hair="Black_Messy_Anime"
              face={shotIdx === 12 ? 'crying' : 'scared'}
              skinColor="#F2CCA8"
              pose={shotIdx === 12 ? 'talk' : 'sit'}
              position={[-1.7, 0.35, -6.2]}
              rotation={[0, 0.35, 0]}
            />
            <WristRopeProp position={[0, 1.45, -6.0]} dropped={false} length={2.8} />
            {(shotIdx !== 10 || Math.floor(frame / 4) % 2 === 0) && (
              <RobloxSeedCharacter
                outfit="School_Cardigan"
                hair="Brown_Floof"
                face={shotIdx === 11 ? 'calmSmile' : 'tired'}
                skinColor="#F2CCA8"
                pose={shotIdx === 11 ? 'talk' : 'sit'}
                position={[1.7, 0.35, -6.2]}
                rotation={[0, -0.35, 0]}
              />
            )}
          </>
        )}

        {/* SHOT 13: Sunrise, Leo gone, knotted rope on floor */}
        {shotIdx === 13 && (
          <>
            <RobloxSeedCharacter
              outfit="Casual_GreyHoodie"
              hair="Black_Messy_Anime"
              face="crying"
              skinColor="#F2CCA8"
              pose="shocked"
              position={[-1.7, 0.35, -6.2]}
              rotation={[0, 0.35, 0]}
            />
            <WristRopeProp position={[0.4, 0.38, -6.0]} dropped={true} />
          </>
        )}

        {/* SHOT 14: Leo calling from bright daylight */}
        {shotIdx === 14 && (
          <RobloxSeedCharacter
            outfit="School_Cardigan"
            hair="Brown_Floof"
            face="bigSmile"
            skinColor="#F2CCA8"
            pose="wave"
            position={[0, 0.2, -6.2]}
            rotation={[0, 0, 0]}
          />
        )}

        {/* SHOT 15: Realization: sunny town, hospital truth */}
        {shotIdx === 15 && (
          <RobloxSeedCharacter
            outfit="Casual_GreyHoodie"
            hair="Black_Messy_Anime"
            face="shocked"
            skinColor="#F2CCA8"
            pose="shocked"
            position={[0, 0.2, -6.2]}
            rotation={[0, 0, 0]}
          />
        )}

        {/* SHOTS 16-18: Next midnight alone by radio, untying rope */}
        {shotIdx >= 16 && (
          <>
            <RobloxSeedCharacter
              outfit="Casual_GreyHoodie"
              hair="Black_Messy_Anime"
              face={shotIdx === 18 ? 'calmSmile' : 'tired'}
              skinColor="#F2CCA8"
              pose="sit"
              position={[-1.5, 0.15, -7.7]}
              rotation={[0, 0.3, 0]}
            />
            <WristRopeProp position={[-0.9, 1.72, -6.1]} dropped={shotIdx === 18} length={1.2} />
          </>
        )}
      </ThreeCanvas>
    </AbsoluteFill>
  );
};
