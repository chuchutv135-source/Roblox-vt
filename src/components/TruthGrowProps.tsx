import React from 'react';
import {AbsoluteFill, spring, useVideoConfig} from 'remotion';

interface PopRingProps {
  position: [number, number, number];
  progress: number;
  color?: string;
}

export const GrowthPopRing: React.FC<PopRingProps> = ({
  position,
  progress,
  color = '#22c55e',
}) => {
  const r = 0.6 + progress * 2.8;
  const y = position[1] + progress * 3.2;
  return (
    <mesh position={[position[0], y, position[2]]} rotation={[Math.PI / 2, 0, 0]}>
      <torusGeometry args={[r, 0.08, 8, 36]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={1.8}
        transparent
        opacity={Math.max(0, 1 - progress)}
      />
    </mesh>
  );
};

export const MayorPodium: React.FC<{position: [number, number, number]}> = ({
  position,
}) => (
  <group position={position}>
    <mesh position={[0, 1.05, 0]} castShadow receiveShadow>
      <boxGeometry args={[1.6, 2.1, 1.1]} />
      <meshStandardMaterial color="#5c3a21" roughness={0.75} />
    </mesh>
    <mesh position={[0, 2.15, 0]} castShadow>
      <boxGeometry args={[1.9, 0.16, 1.3]} />
      <meshStandardMaterial color="#7c4f2b" roughness={0.6} />
    </mesh>
    {/* Mic stand */}
    <mesh position={[0, 2.45, 0.35]}>
      <cylinderGeometry args={[0.03, 0.03, 0.5, 8]} />
      <meshStandardMaterial color="#1e293b" metalness={0.7} roughness={0.3} />
    </mesh>
    <mesh position={[0, 2.72, 0.35]}>
      <sphereGeometry args={[0.09, 10, 10]} />
      <meshStandardMaterial color="#94a3b8" metalness={0.8} roughness={0.2} />
    </mesh>
  </group>
);

export const DoorframeProp: React.FC<{position: [number, number, number]}> = ({
  position,
}) => (
  <group position={position}>
    {/* Left post */}
    <mesh position={[-1.4, 2.4, 0]} castShadow>
      <boxGeometry args={[0.32, 4.8, 0.35]} />
      <meshStandardMaterial color="#f8fafc" roughness={0.6} />
    </mesh>
    {/* Right post */}
    <mesh position={[1.4, 2.4, 0]} castShadow>
      <boxGeometry args={[0.32, 4.8, 0.35]} />
      <meshStandardMaterial color="#f8fafc" roughness={0.6} />
    </mesh>
    {/* Top lintel */}
    <mesh position={[0, 4.9, 0]} castShadow>
      <boxGeometry args={[3.15, 0.35, 0.4]} />
      <meshStandardMaterial color="#e2e8f0" roughness={0.6} />
    </mesh>
  </group>
);

export const BrokenVaseProp: React.FC<{position: [number, number, number]}> = ({
  position,
}) => (
  <group position={position}>
    <mesh position={[-0.35, 0.14, 0.2]} rotation={[0.4, 0.8, 0.5]}>
      <dodecahedronGeometry args={[0.24, 0]} />
      <meshStandardMaterial color="#38bdf8" roughness={0.3} />
    </mesh>
    <mesh position={[0.35, 0.12, -0.1]} rotation={[0.9, 0.2, -0.4]}>
      <dodecahedronGeometry args={[0.2, 0]} />
      <meshStandardMaterial color="#0284c7" roughness={0.3} />
    </mesh>
    <mesh position={[0.05, 0.1, 0.45]} rotation={[0.2, 1.1, 0.7]}>
      <dodecahedronGeometry args={[0.16, 0]} />
      <meshStandardMaterial color="#7dd3fc" roughness={0.3} />
    </mesh>
  </group>
);

interface TruthOverlayHUDProps {
  shotIdx: number;
  beatFrame: number;
  heightLabel: string;
}

export const TruthOverlayHUD: React.FC<TruthOverlayHUDProps> = ({
  shotIdx,
  beatFrame,
  heightLabel,
}) => {
  const {fps} = useVideoConfig();

  const badgePop = spring({
    frame: Math.max(0, beatFrame),
    fps,
    config: {damping: 12, stiffness: 240, mass: 0.5},
    from: 0.85,
    to: 1.0,
  });

  const showRuleSign = shotIdx === 0;
  const showStamp = shotIdx === 12;

  const signScale = spring({
    frame: Math.max(0, beatFrame),
    fps,
    config: {damping: 12, stiffness: 260, mass: 0.5},
    from: 0,
    to: 1,
  });

  const stampScale = spring({
    frame: Math.max(0, beatFrame - 10),
    fps,
    config: {damping: 10, stiffness: 320, mass: 0.4},
    from: 2.6,
    to: 1.0,
  });

  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      {/* Top-right live height badge (Ducki / blocky-shorts style) */}
      <div
        style={{
          position: 'absolute',
          top: 90,
          right: 48,
          backgroundColor: 'rgba(15, 23, 42, 0.88)',
          border: '5px solid #22c55e',
          borderRadius: 22,
          padding: '14px 28px',
          transform: `scale(${badgePop})`,
          boxShadow: '0 10px 28px rgba(0,0,0,0.5)',
        }}
      >
        <div
          style={{
            fontFamily: '"Inter", "Arial Black", sans-serif',
            fontSize: 24,
            fontWeight: 800,
            color: '#94a3b8',
            letterSpacing: '0.06em',
            textAlign: 'center',
          }}
        >
          HEIGHT
        </div>
        <div
          style={{
            fontFamily: '"Inter", "Arial Black", sans-serif',
            fontSize: 52,
            fontWeight: 900,
            color: '#4ade80',
            textAlign: 'center',
            lineHeight: 1.05,
          }}
        >
          {heightLabel}
        </div>
      </div>

      {/* Pop-in Rule Sign Card on Beat 0 */}
      {showRuleSign && (
        <div
          style={{
            position: 'absolute',
            top: 110,
            left: 54,
            backgroundColor: '#fef08a',
            border: '7px solid #1e293b',
            borderRadius: 24,
            padding: '18px 28px',
            transform: `scale(${signScale}) rotate(-2deg)`,
            boxShadow: '0 12px 30px rgba(0,0,0,0.45)',
          }}
        >
          <div
            style={{
              fontFamily: '"Inter", "Arial Black", sans-serif',
              fontSize: 34,
              fontWeight: 900,
              color: '#0f172a',
              lineHeight: 1.15,
            }}
          >
            TRUTH = +2 INCHES
          </div>
          <div
            style={{
              fontFamily: '"Inter", "Arial Black", sans-serif',
              fontSize: 26,
              fontWeight: 800,
              color: '#dc2626',
              marginTop: 4,
            }}
          >
            LIE = SHRINK
          </div>
        </div>
      )}

      {/* Rubber Stamp Overlay on Beat 12 */}
      {showStamp && beatFrame >= 10 && (
        <div
          style={{
            position: 'absolute',
            top: '26%',
            left: 0,
            right: 0,
            display: 'flex',
            justifyContent: 'center',
            transform: `scale(${stampScale}) rotate(-10deg)`,
          }}
        >
          <div
            style={{
              fontFamily: '"Inter", "Arial Black", sans-serif',
              fontSize: 108,
              fontWeight: 900,
              color: '#ef4444',
              border: '14px solid #ef4444',
              borderRadius: 20,
              padding: '8px 42px',
              backgroundColor: 'rgba(255,255,255,0.9)',
              letterSpacing: '0.08em',
              boxShadow: '0 12px 36px rgba(0,0,0,0.55)',
            }}
          >
            LIAR!
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
