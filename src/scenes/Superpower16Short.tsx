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
  MidnightClockProp,
  PowerAura,
  PowerBadge,
  TelekinesisBall,
} from '../components/Superpower16Props';
import type {PoseName} from '../animation/poses';
import type {FaceId} from '../assets/catalog';

export const SUPERPOWER_16_DURATION = cuesData.durationInFrames;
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

// ── Camera helpers ─────────────────────────────────────────────────────────
// Town: Eli at [0,0.2,-6.2] head~[0,4.4,-6.2]
// Jake at [-3.6,0.2,-6.5] head~[-3.6,4.4,-6.5]
// Sister at [3.6,0.2,-6.5]  Dave at [0,0.2,-6.0]

type H = readonly [number, number, number];
// Wide town
const W = (dx = 0, dz = 0): ShotCamera => ({pos:[dx,5.2,5.5+dz], lookAt:[0,3.5,-7], fov:54});
// Medium-wide
const MW = (dx = 0): ShotCamera => ({pos:[dx,4.6,2.5], lookAt:[0,3.8,-6.5], fov:48});
// Medium on Eli
const M = (dx = 0, dy = 0): ShotCamera => ({pos:[dx,4.2+dy,-0.5], lookAt:[0,4.0,-6.2], fov:42});
// Close-up on any head position
const CU = (h: H, d = 2.8, fov = 36): ShotCamera => ({pos:[h[0],h[1],h[2]+d], lookAt:[h[0],h[1],h[2]], fov});
// Extreme close-up
const ECU = (h: H): ShotCamera => ({pos:[h[0],h[1],h[2]+1.6], lookAt:[h[0],h[1],h[2]], fov:26});
// Low dramatic angle
const L = (dx = 0): ShotCamera => ({pos:[dx,1.5,1.5], lookAt:[0,4.5,-6.2], fov:44});
// Behind Eli, looking outward at the town
const BH = (): ShotCamera => ({pos:[0,4.6,-9.5], lookAt:[0,4.0,2.0], fov:46});
// Over-the-shoulder: fromX side, looking at toX,toZ
const OTS = (fx: number, tx: number, tz: number): ShotCamera =>
  ({pos:[fx,3.8,-4.0], lookAt:[tx,4.2,tz], fov:44});

// Head positions
const ELI: H = [0, 4.4, -6.2];
const JAKE: H = [-3.6, 4.4, -6.5];
const SIS: H = [3.6, 4.4, -6.5];
const DAVE: H = [0, 4.4, -6.0];
const MOM: H = [-2.4, 4.4, -5.5];
const DAD: H = [2.8, 4.4, -5.5];
// Bedroom Eli positions
const ELI_BED: H = [-2.5, 4.1, -7.3];  // sitting on bed
const ELI_STD: H = [0.2, 4.4, -6.0];   // standing in bedroom
// Bedroom cameras
const BW = (): ShotCamera => ({pos:[2.0,5.0,2.5], lookAt:[-1.0,3.5,-8.0], fov:52});
const BM = (): ShotCamera => ({pos:[0.5,4.2,-1.5], lookAt:[0.2,4.0,-6.0], fov:42});
const BMS = (): ShotCamera => ({pos:[0.0,4.0,-2.0], lookAt:[-2.5,4.0,-7.3], fov:40});
// Clock insert shot
const CLK = (): ShotCamera => ({pos:[3.5,1.8,-6.5], lookAt:[3.5,1.5,-7.0], fov:30});

interface MSD { cam: ShotCamera; ep: PoseName; ef: FaceId; }
const ms = (c: ShotCamera, ep: PoseName, ef: FaceId): MSD => ({cam:c, ep, ef});

function getMiniShots(shotIdx: number): MSD[] {
  switch (shotIdx) {
    // HOOK 1: establishing town, everyone introduced
    case 0: return [
      ms(W(),           'idle',    'happy'),
      ms(CU(ELI),       'wave',    'happy'),
      ms(CU(JAKE),      'wave',    'yeah'),
      ms(CU(SIS),       'wave',    'bigSmile'),
      ms(W(-2.0),       'wave',    'happy'),
      ms(MW(1.5),       'talk',    'happy'),
      ms(BH(),          'idle',    'happy'),
      ms(L(-1.0),       'wave',    'happy'),
    ];
    // HOOK 2: flying, invisibility, strength
    case 1: return [
      ms(W(),           'idle',    'woah'),
      ms(ECU(ELI),      'idle',    'woah'),
      ms(CU(JAKE),      'idle',    'woah'),
      ms(CU(SIS),       'idle',    'woah'),
      ms(MW(),          'point',   'yeah'),
      ms(ECU(ELI),      'idle',    'bigSmile'),
      ms(L(),           'idle',    'bigSmile'),
      ms(W(2.0),        'wave',    'happy'),
    ];
    // WORLD 1: Jake telekinesis
    case 2: return [
      ms(MW(),          'idle',    'woah'),
      ms(CU(JAKE),      'point',   'smug'),
      ms({pos:[1.3,4.3,-3.0], lookAt:[1.3,4.0,-5.6], fov:28}, 'idle', 'woah'), // ball insert
      ms(CU(ELI),       'idle',    'woah'),
      ms(OTS(-1.5,-3.6,-6.5), 'idle', 'woah'),
      ms(L(-1.0),       'idle',    'woah'),
    ];
    // WORLD 2: Sister super-speed
    case 3: return [
      ms(W(-1.0),       'idle',    'woah'),
      ms(MW(),          'idle',    'woah'),
      ms(CU(SIS, 2.0, 38), 'run', 'bigSmile'),
      ms(ECU(ELI),      'idle',    'woah'),
      ms(L(),           'idle',    'bigSmile'),
      ms(W(1.5),        'idle',    'happy'),
    ];
    // WORLD 3: Dave + cheese
    case 4: return [
      ms(MW(),          'idle',    'laugh'),
      ms(CU(DAVE),      'point',   'silly'),
      ms({pos:[0,5.5,-4.5], lookAt:[0,3.0,-6.0], fov:40}, 'idle', 'laugh'), // cheese from above
      ms(ECU(ELI),      'idle',    'laugh'),
      ms(OTS(1.5,0,-6.0), 'idle', 'laugh'),
      ms(MW(-1.5),      'talk',    'laugh'),
    ];
    // STAKES 1: birthday tomorrow, 3 days no sleep
    case 5: return [
      ms(BW(),          'sit',     'tired'),
      ms(BMS(),         'sit',     'tired'),
      ms(ECU(ELI_BED),  'sit',     'tired'),
      ms(CLK(),         'sit',     'tired'),
      ms(BW(),          'sit',     'scared'),
      ms(ECU(ELI_BED),  'sit',     'scared'),
    ];
    // STAKES 2: what if I got nothing?
    case 6: return [
      ms(ECU(ELI_STD),  'idle',    'scared'),
      ms(BM(),          'idle',    'scared'),
      ms(CLK(),         'idle',    'scared'),
      ms(ECU(ELI_STD),  'idle',    'confused'),
      ms(BW(),          'idle',    'confused'),
      ms(CU(ELI_STD),   'idle',    'scared'),
    ];
    // STAKES 3: mom telekinesis, dad strength
    case 7: return [
      ms(BW(),          'idle',    'scared'),
      ms(CU(MOM),       'idle',    'scared'),
      ms(CU(DAD),       'idle',    'scared'),
      ms(ECU(ELI_STD),  'idle',    'scared'),
      ms(OTS(0.5,-2.4,-5.5), 'idle', 'scared'),
      ms(BM(),          'idle',    'scared'),
    ];
    // CLIMAX 1: midnight struck, body buzzed
    case 8: return [
      ms(W(),           'idle',    'woah'),
      ms(MW(),          'idle',    'woah'),
      ms(ECU(ELI),      'idle',    'woah'),
      ms(L(),           'idle',    'woah'),
      ms(MW(-1.5),      'idle',    'woah'),
      ms(ECU(ELI),      'idle',    'bigSmile'),
    ];
    // CLIMAX 2: nothing happened, no fire, no flight
    case 9: return [
      ms(ECU(ELI),      'idle',    'confused'),
      ms(M(),           'idle',    'confused'),
      ms({pos:[0.6,3.5,0.5], lookAt:[0,3.0,-6.2], fov:38}, 'idle', 'confused'), // hands
      ms(ECU(ELI),      'idle',    'hmph'),
      ms(MW(2.0),       'idle',    'hmph'),
      ms(ECU(ELI),      'idle',    'tired'),
    ];
    // CLIMAX 3: everyone watching, completely still
    case 10: return [
      ms(BH(),          'idle',    'tired'),
      ms(CU(JAKE,2.8,36), 'idle', 'confused'),
      ms(MW(),          'idle',    'tired'),
      ms(CU(SIS,2.8,36),  'idle', 'confused'),
      ms(ECU(ELI),      'idle',    'tired'),
      ms(W(1.5),        'idle',    'tired'),
    ];
    // TWIST 1: Jake gasped
    case 11: return [
      ms(CU(JAKE),      'idle',    'shocked'),
      ms(ECU(JAKE),     'idle',    'shocked'),
      ms(ECU(ELI),      'idle',    'shocked'),
      ms(MW(),          'idle',    'shocked'),
      ms(CU(JAKE),      'idle',    'ohMy'),
      ms(MW(-1.5),      'idle',    'shocked'),
    ];
    // TWIST 2: absorb Jake's telekinesis
    case 12: return [
      ms(M(-1.5),       'point',   'shocked'),
      ms(ECU(ELI),      'point',   'shocked'),
      ms(CU(JAKE),      'shocked', 'shocked'),
      ms(MW(),          'point',   'woah'),
      ms(L(-1.0),       'point',   'woah'),
    ];
    // TWIST 3: absorb sister + dad strength
    case 13: return [
      ms(W(),           'point',   'woah'),
      ms(CU(SIS),       'idle',    'ohMy'),
      ms(CU(DAD),       'idle',    'shocked'),
      ms(ECU(ELI),      'point',   'smug'),
      ms(MW(2.0),       'point',   'smug'),
    ];
    // FINALE 1: I wasn't powerless
    case 14: return [
      ms(ECU(ELI),      'idle',    'smug'),
      ms(MW(),          'idle',    'smug'),
      ms(L(-1.0),       'idle',    'smug'),
      ms(BH(),          'idle',    'smug'),
      ms(ECU(ELI),      'idle',    'smug'),
    ];
    // FINALE 2: I unlocked everyone's
    case 15:
    default: return [
      ms(W(),           'point',   'smug'),
      ms(ECU(ELI),      'idle',    'smug'),
      ms(CU(JAKE),      'idle',    'woah'),
      ms(CU(SIS),       'idle',    'ohMy'),
      ms(L(-1.5),       'point',   'smug'),
      ms(W(2.0),        'idle',    'smug'),
    ];
  }
}

// ── Bedroom location ───────────────────────────────────────────────────────
const BedroomScene: React.FC<{shotIdx: number}> = ({shotIdx}) => (
  <group>
    <color attach="background" args={['#060b18']} />
    <ambientLight intensity={0.6} color="#6b9fd4" />
    <directionalLight position={[3, 8, 5]} intensity={0.9} color="#bfdbfe" castShadow />
    <spotLight position={[3.5, 7, -9]} intensity={2.2} angle={0.38} penumbra={0.6} color="#93c5fd" />

    {/* Floor */}
    <mesh position={[0, 0, -6]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[20, 20]} />
      <RealTextureMaterial surface="planks" color="#4a3220" repeat={[4, 4]} roughness={0.9} />
    </mesh>
    {/* Back wall */}
    <mesh position={[0, 5, -12]} receiveShadow>
      <boxGeometry args={[20, 10, 0.3]} />
      <RealTextureMaterial surface="concrete" color="#1a2540" repeat={[3, 2]} roughness={0.95} />
    </mesh>
    {/* Left wall */}
    <mesh position={[-8, 5, -6]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
      <boxGeometry args={[14, 10, 0.3]} />
      <RealTextureMaterial surface="concrete" color="#1a2540" repeat={[3, 2]} roughness={0.95} />
    </mesh>
    {/* Moonlit window */}
    <mesh position={[3.2, 5.8, -11.8]}>
      <boxGeometry args={[3.0, 2.8, 0.1]} />
      <meshStandardMaterial color="#60a5fa" emissive="#3b82f6" emissiveIntensity={1.1} />
    </mesh>
    {/* Bed */}
    <group position={[-2.5, 0, -8.8]}>
      <mesh position={[0, 0.6, 0]} castShadow receiveShadow>
        <boxGeometry args={[3.6, 1.2, 5.0]} />
        <RealTextureMaterial surface="wood" color="#3d2510" repeat={[2, 2]} />
      </mesh>
      <mesh position={[0, 1.3, 0]} castShadow>
        <boxGeometry args={[3.2, 0.5, 4.6]} />
        <RealTextureMaterial surface="fabric" color="#1e3050" repeat={[2, 2]} />
      </mesh>
      <mesh position={[0, 1.6, -1.6]}>
        <boxGeometry args={[2.4, 0.3, 1.0]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.9} />
      </mesh>
    </group>
    {/* Desk */}
    <mesh position={[3.5, 0.9, -7.0]}>
      <boxGeometry args={[2.4, 0.12, 1.2]} />
      <RealTextureMaterial surface="wood" color="#3d2510" repeat={[1, 1]} />
    </mesh>
    {/* Clock on desk */}
    <MidnightClockProp position={[3.5, 1.5, -7.0]} isMidnight={shotIdx >= 8} />

    {/* Eli */}
    {shotIdx <= 6 && (
      <RobloxSeedCharacter
        outfit="Casual_GreyHoodie"
        hair="Black_Messy_Anime"
        face={shotIdx === 5 ? 'tired' : shotIdx === 6 ? 'scared' : 'confused'}
        skinColor="#F2CCA8"
        pose={shotIdx === 5 ? 'sit' : 'idle'}
        position={shotIdx === 5 ? [-2.5, 1.0, -7.3] : [0.2, 0.2, -6.0]}
        rotation={[0, 0.1, 0]}
        phaseOffset={0}
      />
    )}
    {/* Shot 7: Parents */}
    {shotIdx === 7 && (
      <>
        <RobloxSeedCharacter outfit="Casual_GreyHoodie" hair="Black_Messy_Anime"
          face="scared" skinColor="#F2CCA8" pose="idle"
          position={[0.2, 0.2, -6.0]} phaseOffset={0} />
        <RobloxSeedCharacter outfit="Doctor_LabCoat" hair="Blonde_Bob"
          face="smug" skinColor="#F5DEC9" pose="talk"
          position={[-2.4, 0.2, -5.5]} rotation={[0, 0.3, 0]} phaseOffset={0.6} />
        <TelekinesisBall position={[-1.0, 3.9, -5.0]} color="#38bdf8" />
        <RobloxSeedCharacter outfit="Worker_HiVis" hair="Bacon_Brown"
          face="yeah" skinColor="#E6B891" pose="idle"
          position={[2.8, 0.2, -5.5]} rotation={[0, -0.3, 0]} phaseOffset={1.2} />
        <PowerBadge position={[-2.4, 5.8, -5.5]} color="#38bdf8" />
        <PowerBadge position={[2.8, 5.8, -5.5]} color="#fb923c" />
      </>
    )}
  </group>
);

export const Superpower16Short: React.FC = () => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();

  const shotIdx = getBeatIndex(frame);
  const beat = BEATS[shotIdx];
  const beatSpan = Math.max(1, beat.endFrame - beat.startFrame);
  const t = Math.max(0, Math.min(1, (frame - beat.startFrame) / beatSpan));

  // Mini-cut system: cut every CUT_FRAMES
  const localFrame = Math.max(0, frame - beat.startFrame);
  const miniCut = Math.floor(localFrame / CUT_FRAMES);
  const framesInCut = localFrame % CUT_FRAMES;
  // Ease-out within mini-cut for smooth push-in feel
  const mt = 1 - (1 - framesInCut / CUT_FRAMES) ** 2;
  // Pose blend alpha: 0→1 over BLEND_FRAMES at start of each mini-cut
  const poseAlpha = Math.min(1, framesInCut / BLEND_FRAMES);

  const miniShots = getMiniShots(shotIdx);
  const nShots = miniShots.length;
  const curMsIdx = ((miniCut % nShots) + nShots) % nShots;
  const prevMsIdx = ((miniCut - 1) % nShots + nShots) % nShots;
  const curMs = miniShots[curMsIdx];
  const prevMs = miniShots[prevMsIdx];

  // Subtle push-in within mini-cut: ECU gets a 0.3-unit zoom, wide gets x-drift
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

  const isBedroom = shotIdx >= 5 && shotIdx <= 7;
  const townMood: TownMood =
    shotIdx >= 8 && shotIdx <= 10 ? 'night' :
    shotIdx >= 11 && shotIdx <= 13 ? 'alert' : 'day';

  const sisterRunX = lerp(-6.0, 6.0, t);
  const absorptionProgress = shotIdx === 12 ? t : shotIdx === 13 ? 0.5 + t * 0.5 : 0;

  return (
    <AbsoluteFill style={{backgroundColor: '#000'}}>
      <Audio src={staticFile('audio/superpower-16.wav')} />
      <ThreeCanvas width={width} height={height} shadows="percentage">
        <CameraController pos={animCam.pos} lookAt={animCam.lookAt} fov={animCam.fov} />

        {/* ── LOCATION ─────────────────────────────────── */}
        {isBedroom ? (
          <BedroomScene shotIdx={shotIdx} />
        ) : (
          <RobloxTown mood={townMood} hideSigns={true} showLawBillboard={false} />
        )}

        {/* ── SHOTS 0-1: HOOK ──────────────────────────── */}
        {shotIdx <= 1 && (
          <>
            <RobloxSeedCharacter
              outfit="Casual_GreyHoodie" hair="Black_Messy_Anime"
              face={curMs.ef} skinColor="#F2CCA8"
              pose={curMs.ep} blendFromPose={prevMs.ep} blendAlpha={poseAlpha}
              position={[0, 0.2, -6.2]} phaseOffset={0}
            />
            <PowerBadge position={[0, 5.8, -6.2]} color="#94a3b8" active={false} />
            <RobloxSeedCharacter
              outfit="Street_Hoodie_Green" hair="Blonde"
              face="yeah" skinColor="#E6B891"
              pose="wave" position={[-3.8, 0.2, -7.0]} rotation={[0, 0.3, 0]} phaseOffset={0.5}
            />
            <PowerBadge position={[-3.8, 5.8, -7.0]} color="#818cf8" />
            <RobloxSeedCharacter
              outfit="School_Cardigan" hair="Cute_Girl"
              face="bigSmile" skinColor="#F2CCA8"
              pose="wave" position={[3.8, 0.2, -7.0]} rotation={[0, -0.3, 0]} phaseOffset={1.1}
            />
            <PowerBadge position={[3.8, 5.8, -7.0]} color="#f472b6" />
            {shotIdx === 1 && (
              <>
                <PowerAura position={[-3.8, 2.8, -7.0]} color="#818cf8" radius={1.8} />
                <PowerAura position={[3.8, 2.8, -7.0]} color="#f472b6" radius={1.8} />
              </>
            )}
          </>
        )}

        {/* ── SHOT 2: Jake telekinesis ──────────────────── */}
        {shotIdx === 2 && (
          <>
            <RobloxSeedCharacter
              outfit="Street_Hoodie_Green" hair="Blonde"
              face={curMs.ef} skinColor="#E6B891"
              pose={curMs.ep} blendFromPose={prevMs.ep} blendAlpha={poseAlpha}
              position={[0, 0.2, -6.2]} rotation={[0, 0.15, 0]} phaseOffset={0.3}
            />
            <PowerBadge position={[0, 5.8, -6.2]} color="#818cf8" />
            <TelekinesisBall position={[1.3, 4.0, -5.6]} color="#818cf8" />
            <TelekinesisBall position={[-0.8, 3.4, -5.2]} color="#a5b4fc" />
            <TelekinesisBall position={[2.0, 4.6, -6.0]} color="#6366f1" />
            <RobloxSeedCharacter
              outfit="Casual_GreyHoodie" hair="Black_Messy_Anime"
              face="woah" skinColor="#F2CCA8"
              pose="idle" position={[-3.4, 0.2, -6.2]} rotation={[0, 0.4, 0]} phaseOffset={0.9}
            />
          </>
        )}

        {/* ── SHOT 3: Sister super-speed ────────────────── */}
        {shotIdx === 3 && (
          <>
            <RobloxSeedCharacter
              outfit="School_Cardigan" hair="Cute_Girl"
              face="bigSmile" skinColor="#F2CCA8"
              pose="run" position={[sisterRunX, 0.2, -6.0]}
              rotation={[0, Math.PI / 2, 0]} phaseOffset={0}
            />
            <PowerBadge position={[sisterRunX, 5.8, -6.0]} color="#f472b6" />
            <PowerAura position={[sisterRunX - 0.8, 2.6, -6.0]} color="#f472b6" radius={1.4} />
            <RobloxSeedCharacter
              outfit="Casual_GreyHoodie" hair="Black_Messy_Anime"
              face="woah" skinColor="#F2CCA8"
              pose="idle" position={[0, 0.2, -4.5]} rotation={[0, Math.PI, 0]} phaseOffset={0.7}
            />
          </>
        )}

        {/* ── SHOT 4: Dave cheese ───────────────────────── */}
        {shotIdx === 4 && (
          <>
            <RobloxSeedCharacter
              outfit="Businessman_Suit" hair="Bacon_Brown"
              face={curMs.ef} skinColor="#E6B891"
              pose={curMs.ep} blendFromPose={prevMs.ep} blendAlpha={poseAlpha}
              position={[0, 0.2, -6.0]} phaseOffset={0.2}
            />
            <PowerBadge position={[0, 5.8, -6.0]} color="#f59e0b" />
            <FloatingCheese position={[0, 0.2, -6.0]} />
            <RobloxSeedCharacter
              outfit="Casual_GreyHoodie" hair="Black_Messy_Anime"
              face="laugh" skinColor="#F2CCA8"
              pose="idle" position={[-3.4, 0.2, -6.5]} rotation={[0, 0.4, 0]} phaseOffset={0.8}
            />
          </>
        )}

        {/* ── SHOTS 8-10: CLIMAX ──────────────────────── */}
        {shotIdx >= 8 && shotIdx <= 10 && (
          <>
            <RobloxSeedCharacter
              outfit="Casual_GreyHoodie" hair="Black_Messy_Anime"
              face={curMs.ef} skinColor="#F2CCA8"
              pose={curMs.ep} blendFromPose={prevMs.ep} blendAlpha={poseAlpha}
              position={[0, 0.2, -6.2]} phaseOffset={0}
            />
            <PowerBadge position={[0, 5.8, -6.2]} color="#94a3b8" active={false} />
            {shotIdx === 8 && <PowerAura position={[0, 2.8, -6.2]} color="#38bdf8" radius={2.4} />}
            {shotIdx >= 10 && (
              <>
                <RobloxSeedCharacter outfit="Street_Hoodie_Green" hair="Blonde"
                  face="confused" skinColor="#E6B891" pose="idle"
                  position={[-3.6, 0.2, -7.0]} rotation={[0, 0.4, 0]} phaseOffset={0.5} />
                <RobloxSeedCharacter outfit="School_Cardigan" hair="Cute_Girl"
                  face="confused" skinColor="#F2CCA8" pose="idle"
                  position={[3.6, 0.2, -7.0]} rotation={[0, -0.4, 0]} phaseOffset={1.0} />
                <RobloxSeedCharacter outfit="Worker_HiVis" hair="Bacon_Brown"
                  face="hmph" skinColor="#E6B891" pose="idle"
                  position={[-2.0, 0.2, -8.5]} rotation={[0, 0.2, 0]} phaseOffset={1.5} />
                <RobloxSeedCharacter outfit="Doctor_LabCoat" hair="Blonde_Bob"
                  face="tired" skinColor="#F5DEC9" pose="idle"
                  position={[2.0, 0.2, -8.5]} rotation={[0, -0.2, 0]} phaseOffset={0.3} />
              </>
            )}
          </>
        )}

        {/* ── SHOTS 11-13: TWIST / ABSORPTION ───────── */}
        {shotIdx >= 11 && shotIdx <= 13 && (
          <>
            <RobloxSeedCharacter
              outfit="Casual_GreyHoodie" hair="Black_Messy_Anime"
              face={curMs.ef} skinColor="#F2CCA8"
              pose={curMs.ep} blendFromPose={prevMs.ep} blendAlpha={poseAlpha}
              position={[0, 0.2, -6.2]} phaseOffset={0}
            />
            <PowerAura position={[0, 2.8, -6.2]} color="#a855f7" radius={lerp(1.8, 3.2, t)} />
            <PowerBadge position={[0, 5.8, -6.2]} color="#a855f7" active={true} />
            <RobloxSeedCharacter outfit="Street_Hoodie_Green" hair="Blonde"
              face="shocked" skinColor="#E6B891" pose="shocked"
              position={[-3.6, 0.2, -6.5]} rotation={[0, 0.4, 0]} phaseOffset={0.5} />
            <RobloxSeedCharacter outfit="School_Cardigan" hair="Cute_Girl"
              face={shotIdx >= 12 ? 'ohMy' : 'confused'} skinColor="#F2CCA8"
              pose={shotIdx >= 12 ? 'shocked' : 'idle'}
              position={[3.6, 0.2, -6.5]} rotation={[0, -0.4, 0]} phaseOffset={1.0} />
            <RobloxSeedCharacter outfit="Worker_HiVis" hair="Bacon_Brown"
              face={shotIdx >= 13 ? 'shocked' : 'hmph'} skinColor="#E6B891" pose="idle"
              position={[2.4, 0.2, -8.5]} rotation={[0, -0.25, 0]} phaseOffset={1.5} />
            {shotIdx === 11 && (
              <CopyEffect from={[-3.6, 3.2, -6.5]} to={[0, 3.2, -6.2]} color="#818cf8" count={6} />
            )}
            {shotIdx === 12 && (
              <>
                <CopyEffect from={[-3.6, 3.2, -6.5]} to={[0, 3.2, -6.2]} color="#818cf8" count={10} />
                <AbsorptionRing position={[0, 2.5, -6.2]} progress={absorptionProgress} color="#818cf8" />
                <TelekinesisBall position={[-1.4, 4.2, -5.8]} color="#818cf8" />
              </>
            )}
            {shotIdx === 13 && (
              <>
                <CopyEffect from={[3.6, 3.2, -6.5]} to={[0, 3.2, -6.2]} color="#f472b6" count={8} />
                <CopyEffect from={[2.4, 3.2, -8.5]} to={[0, 3.2, -6.2]} color="#fb923c" count={8} />
                <AbsorptionRing position={[0, 2.5, -6.2]} progress={t} color="#c084fc" />
                <TelekinesisBall position={[-1.5, 4.0, -5.6]} color="#818cf8" />
                <TelekinesisBall position={[1.5, 3.8, -5.4]} color="#f472b6" />
              </>
            )}
          </>
        )}

        {/* ── SHOTS 14-15: FINALE ─────────────────────── */}
        {shotIdx >= 14 && (
          <>
            <RobloxSeedCharacter
              outfit="Casual_GreyHoodie" hair="Black_Messy_Anime"
              face={curMs.ef} skinColor="#F2CCA8"
              pose={curMs.ep} blendFromPose={prevMs.ep} blendAlpha={poseAlpha}
              position={[0, 0.2, -6.0]} phaseOffset={0}
            />
            <PowerAura position={[0, 2.9, -6.0]} color="#a855f7" radius={lerp(2.8, 3.5, t)} />
            <PowerBadge position={[0, 5.8, -6.0]} color="#f9a8d4" active={true} />
            <TelekinesisBall position={[-1.6, 4.3, -5.5]} color="#818cf8" />
            <TelekinesisBall position={[1.6, 3.9, -5.3]} color="#f472b6" />
            <TelekinesisBall position={[0, 5.2, -5.8]} color="#fb923c" />
            {shotIdx === 15 && (
              <>
                <RobloxSeedCharacter outfit="Street_Hoodie_Green" hair="Blonde"
                  face="woah" skinColor="#E6B891" pose="shocked"
                  position={[-3.8, 0.2, -7.2]} rotation={[0, 0.45, 0]} phaseOffset={0.5} />
                <RobloxSeedCharacter outfit="School_Cardigan" hair="Cute_Girl"
                  face="ohMy" skinColor="#F2CCA8" pose="shocked"
                  position={[3.8, 0.2, -7.2]} rotation={[0, -0.45, 0]} phaseOffset={1.1} />
                <RobloxSeedCharacter outfit="Worker_HiVis" hair="Bacon_Brown"
                  face="shocked" skinColor="#E6B891" pose="shocked"
                  position={[0, 0.2, -9.5]} phaseOffset={1.6} />
                <RobloxSeedCharacter outfit="Doctor_LabCoat" hair="Blonde_Bob"
                  face="ohMy" skinColor="#F5DEC9" pose="shocked"
                  position={[-2.4, 0.2, -9.0]} rotation={[0, 0.25, 0]} phaseOffset={0.8} />
              </>
            )}
          </>
        )}
      </ThreeCanvas>

      <ShortsHUD captions={CAPTIONS} />
    </AbsoluteFill>
  );
};
