import React from 'react';
import {useCurrentFrame} from 'remotion';
import {NoiseMaterial} from '../materials/robloxMaterials';

/** 3D Vintage Wooden Radio with glowing amber dial */
export const VintageRadioProp: React.FC<{
  position: [number, number, number];
  rotation?: [number, number, number];
  active?: boolean;
}> = ({position, rotation = [0, 0, 0], active = true}) => {
  const frame = useCurrentFrame();
  const pulse = active ? 1.8 + Math.sin(frame * 0.35) * 0.7 : 0.4;
  return (
    <group position={position} rotation={rotation}>
      {/* Wooden cabinet */}
      <mesh position={[0, 0.38, 0]} castShadow>
        <boxGeometry args={[1.1, 0.76, 0.55]} />
        <NoiseMaterial kind="wood" color="#78350f" repeat={[2, 2]} roughness={0.75} />
      </mesh>
      {/* Speaker grille */}
      <mesh position={[-0.22, 0.42, 0.29]}>
        <boxGeometry args={[0.5, 0.46, 0.04]} />
        <NoiseMaterial kind="metal" color="#1e293b" metalness={0.6} roughness={0.5} />
      </mesh>
      {/* Glowing amber tuning dial */}
      <mesh position={[0.28, 0.48, 0.29]}>
        <boxGeometry args={[0.32, 0.22, 0.04]} />
        <meshStandardMaterial
          color="#fbbf24"
          emissive="#f59e0b"
          emissiveIntensity={pulse}
          roughness={0.2}
        />
      </mesh>
      {/* Antenna */}
      <mesh position={[0.38, 1.1, -0.1]} rotation={[0, 0, -0.12]}>
        <cylinderGeometry args={[0.02, 0.03, 0.9, 8]} />
        <NoiseMaterial kind="metal" color="#94a3b8" metalness={0.85} roughness={0.25} />
      </mesh>
      {active && <pointLight position={[0.28, 0.5, 0.6]} color="#fbbf24" intensity={10} distance={6} />}
    </group>
  );
};

/** Smashed radio pieces on the floor (Mr. Hale) */
export const SmashedRadioProp: React.FC<{position: [number, number, number]}> = ({position}) => {
  return (
    <group position={position}>
      <mesh position={[-0.3, 0.14, 0.1]} rotation={[0.2, 0.5, 0.3]} castShadow>
        <boxGeometry args={[0.6, 0.28, 0.4]} />
        <NoiseMaterial kind="wood" color="#78350f" roughness={0.85} />
      </mesh>
      <mesh position={[0.35, 0.1, -0.15]} rotation={[-0.1, -0.7, 0.2]} castShadow>
        <boxGeometry args={[0.45, 0.2, 0.35]} />
        <NoiseMaterial kind="metal" color="#334155" metalness={0.7} roughness={0.4} />
      </mesh>
      <mesh position={[0.05, 0.05, 0.35]} rotation={[0, 0.8, 1.4]}>
        <cylinderGeometry args={[0.02, 0.03, 0.7, 6]} />
        <NoiseMaterial kind="metal" color="#94a3b8" metalness={0.8} />
      </mesh>
    </group>
  );
};

/** Warm glowing porch lantern */
export const PorchLightProp: React.FC<{position: [number, number, number]}> = ({position}) => {
  const frame = useCurrentFrame();
  const glow = 2.0 + Math.sin(frame * 0.12) * 0.3;
  return (
    <group position={position}>
      <mesh position={[0, 0.2, 0]}>
        <boxGeometry args={[0.32, 0.42, 0.32]} />
        <meshStandardMaterial color="#fef08a" emissive="#f59e0b" emissiveIntensity={glow} />
      </mesh>
      <mesh position={[0, 0.46, 0]}>
        <coneGeometry args={[0.28, 0.22, 4]} />
        <NoiseMaterial kind="metal" color="#1e293b" metalness={0.7} />
      </mesh>
      <pointLight position={[0, 0.1, 0.3]} color="#fbbf24" intensity={22} distance={14} />
    </group>
  );
};

/** 3D Knotted Rope (either stretched between wrists or dropped on the floor) */
export const WristRopeProp: React.FC<{
  position: [number, number, number];
  dropped?: boolean;
  length?: number;
}> = ({position, dropped = false, length = 3.2}) => {
  if (dropped) {
    return (
      <group position={position}>
        <mesh position={[0, 0.08, 0]} rotation={[Math.PI / 2, 0, 0.4]} castShadow>
          <torusGeometry args={[0.32, 0.06, 8, 16]} />
          <NoiseMaterial kind="stucco" color="#d6b48c" roughness={0.9} />
        </mesh>
        <mesh position={[0.38, 0.06, 0.12]} rotation={[Math.PI / 2, 0, -0.6]} castShadow>
          <cylinderGeometry args={[0.055, 0.055, 0.9, 8]} />
          <NoiseMaterial kind="stucco" color="#c29b6c" roughness={0.9} />
        </mesh>
      </group>
    );
  }
  return (
    <group position={position}>
      <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.055, 0.055, length, 10]} />
        <NoiseMaterial kind="stucco" color="#d6b48c" roughness={0.9} />
      </mesh>
      {/* Three knots in the middle */}
      {[-0.22, 0, 0.22].map((kx) => (
        <mesh key={kx} position={[kx, 0, 0]} castShadow>
          <sphereGeometry args={[0.095, 10, 10]} />
          <NoiseMaterial kind="stucco" color="#b48a5a" roughness={0.9} />
        </mesh>
      ))}
    </group>
  );
};
