import React from 'react';
import {useCurrentFrame} from 'remotion';

interface PowerAuraProps {
  position: [number, number, number];
  color?: string;
  radius?: number;
}

export const PowerAura: React.FC<PowerAuraProps> = ({
  position,
  color = '#a78bfa',
  radius = 2.2,
}) => {
  const frame = useCurrentFrame();
  const pulse = 0.85 + Math.sin(frame * 0.18) * 0.15;
  return (
    <mesh position={position} scale={[pulse, pulse, pulse]}>
      <sphereGeometry args={[radius, 24, 24]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={1.2}
        transparent
        opacity={0.22 + Math.sin(frame * 0.12) * 0.06}
        depthWrite={false}
      />
    </mesh>
  );
};

interface CopyEffectProps {
  from: [number, number, number];
  to: [number, number, number];
  color?: string;
  count?: number;
}

export const CopyEffect: React.FC<CopyEffectProps> = ({
  from,
  to,
  color = '#38bdf8',
  count = 8,
}) => {
  const frame = useCurrentFrame();
  const orbs = Array.from({length: count});
  return (
    <>
      {orbs.map((_, i) => {
        const t = (i / count + frame * 0.025) % 1;
        const x = from[0] + (to[0] - from[0]) * t;
        const y = from[1] + (to[1] - from[1]) * t + Math.sin(t * Math.PI) * 1.4;
        const z = from[2] + (to[2] - from[2]) * t;
        const scale = 0.18 + Math.sin(t * Math.PI) * 0.12;
        return (
          <mesh key={i} position={[x, y, z]} scale={[scale, scale, scale]}>
            <sphereGeometry args={[1, 8, 8]} />
            <meshStandardMaterial
              color={color}
              emissive={color}
              emissiveIntensity={2}
              transparent
              opacity={0.85}
            />
          </mesh>
        );
      })}
    </>
  );
};

interface FloatingCheeseProps {
  position: [number, number, number];
}

export const FloatingCheese: React.FC<FloatingCheeseProps> = ({position}) => {
  const frame = useCurrentFrame();
  const wedges = [
    {offset: 0, color: '#fbbf24'},
    {offset: Math.PI * 0.66, color: '#f59e0b'},
    {offset: Math.PI * 1.33, color: '#d97706'},
  ];
  return (
    <>
      {wedges.map((w, i) => {
        const angle = w.offset + frame * 0.055;
        const r = 1.6;
        const x = position[0] + Math.cos(angle) * r;
        const z = position[2] + Math.sin(angle) * r;
        const y = position[1] + 3.5 + Math.sin(frame * 0.09 + w.offset) * 0.35;
        return (
          <mesh key={i} position={[x, y, z]} rotation={[0.4, angle, 0.2]}>
            <boxGeometry args={[0.55, 0.38, 0.55]} />
            <meshStandardMaterial color={w.color} roughness={0.6} metalness={0.05} />
          </mesh>
        );
      })}
    </>
  );
};

interface TelekinesisBallProps {
  position: [number, number, number];
  color?: string;
}

export const TelekinesisBall: React.FC<TelekinesisBallProps> = ({
  position,
  color = '#818cf8',
}) => {
  const frame = useCurrentFrame();
  const bob = Math.sin(frame * 0.14) * 0.28;
  const spin = frame * 0.06;
  return (
    <mesh
      position={[position[0], position[1] + bob, position[2]]}
      rotation={[spin * 0.4, spin, spin * 0.3]}
    >
      <icosahedronGeometry args={[0.52, 1]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={1.5}
        transparent
        opacity={0.9}
        roughness={0.1}
        metalness={0.4}
      />
    </mesh>
  );
};

interface AbsorptionRingProps {
  position: [number, number, number];
  progress: number;
  color?: string;
}

export const AbsorptionRing: React.FC<AbsorptionRingProps> = ({
  position,
  progress,
  color = '#a78bfa',
}) => {
  const r = 0.3 + progress * 3.5;
  return (
    <mesh position={position} rotation={[Math.PI / 2, 0, 0]}>
      <torusGeometry args={[r, 0.08, 8, 48]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={2}
        transparent
        opacity={Math.max(0, 1 - progress)}
      />
    </mesh>
  );
};
