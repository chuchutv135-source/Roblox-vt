import React from 'react';
import {useCurrentFrame} from 'remotion';

const RAINBOW_COLORS = ['#ef4444', '#f59e0b', '#22c55e', '#38bdf8', '#a855f7'];

interface EyeOrbBadgeProps {
  position: [number, number, number];
  color?: string;
  rainbow?: boolean;
  active?: boolean;
}

export const EyeOrbBadge: React.FC<EyeOrbBadgeProps> = ({
  position,
  color = '#94a3b8',
  rainbow = false,
  active = true,
}) => {
  const frame = useCurrentFrame();
  const bob = Math.sin(frame * 0.14) * 0.14;
  const spin = frame * 0.05;
  const activeColor = rainbow
    ? RAINBOW_COLORS[Math.floor(frame / 4) % RAINBOW_COLORS.length]
    : color;

  return (
    <group position={[position[0], position[1] + bob, position[2]]}>
      {/* Glowing iris sphere */}
      <mesh>
        <sphereGeometry args={[0.28, 16, 16]} />
        <meshStandardMaterial
          color={active ? activeColor : '#64748b'}
          emissive={active ? activeColor : '#1e293b'}
          emissiveIntensity={active ? 1.8 : 0.25}
          roughness={0.2}
          metalness={0.4}
        />
      </mesh>
      {/* Pupil */}
      <mesh position={[0, 0, 0.22]}>
        <sphereGeometry args={[0.1, 10, 10]} />
        <meshStandardMaterial color="#020617" roughness={0.1} />
      </mesh>
      {/* Orbiting ring */}
      <mesh rotation={[Math.PI / 2.4, spin, 0]}>
        <torusGeometry args={[0.45, 0.04, 8, 24]} />
        <meshStandardMaterial
          color={active ? activeColor : '#475569'}
          emissive={active ? activeColor : '#000000'}
          emissiveIntensity={active ? 1.4 : 0}
        />
      </mesh>
    </group>
  );
};

interface FireBurstProps {
  position: [number, number, number];
  scale?: number;
}

export const FireBurst: React.FC<FireBurstProps> = ({position, scale = 1}) => {
  const frame = useCurrentFrame();
  const tongues = [0, 1, 2, 3, 4, 5];
  return (
    <group position={position} scale={[scale, scale, scale]}>
      {tongues.map((i) => {
        const phase = (frame * 0.08 + i * 0.35) % 1;
        const angle = (i / tongues.length) * Math.PI * 2 + frame * 0.04;
        const r = 0.45 * (1 - phase * 0.5);
        const y = phase * 2.8;
        const s = (1 - phase) * 0.45 + 0.1;
        const col = phase < 0.4 ? '#fef08a' : phase < 0.75 ? '#f97316' : '#ef4444';
        return (
          <mesh
            key={i}
            position={[Math.cos(angle) * r, y, Math.sin(angle) * r]}
            scale={[s, s * 1.6, s]}
          >
            <dodecahedronGeometry args={[0.6, 0]} />
            <meshStandardMaterial
              color={col}
              emissive={col}
              emissiveIntensity={2.0}
              transparent
              opacity={1 - phase * 0.85}
            />
          </mesh>
        );
      })}
    </group>
  );
};

interface IceSpireClusterProps {
  position: [number, number, number];
  progress?: number;
}

export const IceSpireCluster: React.FC<IceSpireClusterProps> = ({
  position,
  progress = 1,
}) => {
  const frame = useCurrentFrame();
  const spires = [
    {dx: 0, dz: 0, h: 2.6, rx: 0, rz: 0},
    {dx: -0.7, dz: 0.4, h: 1.9, rx: 0.2, rz: 0.25},
    {dx: 0.75, dz: 0.35, h: 2.1, rx: 0.15, rz: -0.25},
    {dx: -0.4, dz: -0.65, h: 1.7, rx: -0.22, rz: 0.18},
    {dx: 0.5, dz: -0.6, h: 1.8, rx: -0.18, rz: -0.2},
  ];
  const shimmer = 1.2 + Math.sin(frame * 0.18) * 0.4;
  const growth = Math.max(0.1, Math.min(1, progress));

  return (
    <group position={position}>
      {spires.map((sp, i) => (
        <mesh
          key={i}
          position={[sp.dx, (sp.h * growth) / 2, sp.dz]}
          rotation={[sp.rx, i * 0.7, sp.rz]}
        >
          <coneGeometry args={[0.32, sp.h * growth, 5]} />
          <meshStandardMaterial
            color="#bae6fd"
            emissive="#38bdf8"
            emissiveIntensity={shimmer}
            transparent
            opacity={0.88}
            roughness={0.1}
            metalness={0.3}
          />
        </mesh>
      ))}
    </group>
  );
};

interface VineGrowthProps {
  position: [number, number, number];
  progress?: number;
}

export const VineGrowth: React.FC<VineGrowthProps> = ({
  position,
  progress = 1,
}) => {
  const frame = useCurrentFrame();
  const sway = Math.sin(frame * 0.1) * 0.12;
  const g = Math.max(0.15, Math.min(1, progress));
  const stalks = [
    {dx: -0.8, dz: 0.3, h: 2.4, rot: 0.2},
    {dx: 0.85, dz: 0.2, h: 2.7, rot: -0.22},
    {dx: -0.2, dz: -0.7, h: 2.1, rot: 0.12},
    {dx: 0.35, dz: 0.75, h: 1.9, rot: -0.15},
  ];

  return (
    <group position={position}>
      {stalks.map((st, i) => (
        <group
          key={i}
          position={[st.dx, 0, st.dz]}
          rotation={[0, i * 1.1, st.rot + sway * (i % 2 === 0 ? 1 : -1)]}
        >
          <mesh position={[0, (st.h * g) / 2, 0]}>
            <cylinderGeometry args={[0.09, 0.15, st.h * g, 6]} />
            <meshStandardMaterial color="#16a34a" roughness={0.7} />
          </mesh>
          <mesh position={[0, st.h * g, 0]}>
            <dodecahedronGeometry args={[0.28 * g, 0]} />
            <meshStandardMaterial
              color="#4ade80"
              emissive="#22c55e"
              emissiveIntensity={0.8}
              roughness={0.5}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
};

interface TimeRingHaloProps {
  position: [number, number, number];
}

export const TimeRingHalo: React.FC<TimeRingHaloProps> = ({position}) => {
  const frame = useCurrentFrame();
  const spin = frame * 0.04;
  return (
    <group position={position}>
      <mesh rotation={[Math.PI / 2, 0, spin]}>
        <torusGeometry args={[2.2, 0.07, 8, 48]} />
        <meshStandardMaterial
          color="#fde047"
          emissive="#eab308"
          emissiveIntensity={1.6}
        />
      </mesh>
      <mesh rotation={[Math.PI / 2.2, spin * 0.6, -spin * 0.8]}>
        <torusGeometry args={[1.6, 0.05, 8, 36]} />
        <meshStandardMaterial
          color="#fef08a"
          emissive="#facc15"
          emissiveIntensity={1.4}
        />
      </mesh>
    </group>
  );
};

interface RainbowPrismAuraProps {
  position: [number, number, number];
  radius?: number;
}

export const RainbowPrismAura: React.FC<RainbowPrismAuraProps> = ({
  position,
  radius = 2.6,
}) => {
  const frame = useCurrentFrame();
  return (
    <group position={position}>
      {RAINBOW_COLORS.map((col, i) => {
        const angle = frame * 0.05 + (i / RAINBOW_COLORS.length) * Math.PI * 2;
        const r = radius * 0.72;
        const rx = Math.sin(angle * 0.7 + i) * 0.8;
        const ry = angle;
        return (
          <mesh key={i} rotation={[rx, ry, i * 0.4]}>
            <torusGeometry args={[r, 0.06, 8, 36]} />
            <meshStandardMaterial
              color={col}
              emissive={col}
              emissiveIntensity={1.8}
              transparent
              opacity={0.75}
            />
          </mesh>
        );
      })}
    </group>
  );
};
