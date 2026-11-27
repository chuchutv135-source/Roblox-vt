import React from 'react';
import {useCurrentFrame} from 'remotion';
import {NoiseMaterial} from '../materials/robloxMaterials';

/** 3D Town Power Scanner Archway on City Hall Plaza */
export const TownScannerArchProp: React.FC<{
  position: [number, number, number];
  alertColor?: string;
}> = ({position, alertColor = '#22d3ee'}) => {
  const frame = useCurrentFrame();
  const scanY = 2.6 + Math.sin(frame * 0.2) * 1.4;
  return (
    <group position={position}>
      {/* Left & right metallic pillars */}
      <mesh position={[-2.2, 2.7, 0]} castShadow>
        <boxGeometry args={[0.5, 5.4, 0.5]} />
        <NoiseMaterial kind="metal" color="#334155" metalness={0.8} roughness={0.28} />
      </mesh>
      <mesh position={[2.2, 2.7, 0]} castShadow>
        <boxGeometry args={[0.5, 5.4, 0.5]} />
        <NoiseMaterial kind="metal" color="#334155" metalness={0.8} roughness={0.28} />
      </mesh>
      {/* Top crossbar */}
      <mesh position={[0, 5.5, 0]} castShadow>
        <boxGeometry args={[5.2, 0.55, 0.7]} />
        <NoiseMaterial kind="metal" color="#1e293b" metalness={0.85} roughness={0.25} />
      </mesh>
      {/* Sweeping laser beam */}
      <mesh position={[0, scanY, 0]}>
        <boxGeometry args={[4.1, 0.12, 0.18]} />
        <meshStandardMaterial
          color={alertColor}
          emissive={alertColor}
          emissiveIntensity={2.4}
          roughness={0.2}
        />
      </mesh>
      <pointLight position={[0, scanY, 0.5]} color={alertColor} intensity={16} distance={9} />
    </group>
  );
};

/** 3D Heavy Cargo Truck lifted effortlessly in mid-air */
export const FloatingTruckProp: React.FC<{
  position: [number, number, number];
  rotation?: [number, number, number];
}> = ({position, rotation = [0, 0, 0]}) => {
  const frame = useCurrentFrame();
  const hover = Math.sin(frame * 0.14) * 0.18;
  return (
    <group position={[position[0], position[1] + hover, position[2]]} rotation={rotation}>
      {/* Truck cargo bed */}
      <mesh position={[-0.6, 1.3, 0]} castShadow>
        <boxGeometry args={[3.4, 1.8, 2.1]} />
        <NoiseMaterial kind="metal" color="#ef4444" metalness={0.55} roughness={0.35} />
      </mesh>
      {/* Truck cab */}
      <mesh position={[1.7, 1.0, 0]} castShadow>
        <boxGeometry args={[1.4, 1.4, 2.0]} />
        <NoiseMaterial kind="metal" color="#dc2626" metalness={0.55} roughness={0.35} />
      </mesh>
      {/* Windshield */}
      <mesh position={[2.42, 1.2, 0]}>
        <boxGeometry args={[0.06, 0.65, 1.65]} />
        <meshStandardMaterial color="#93c5fd" metalness={0.9} roughness={0.1} />
      </mesh>
      {/* Four wheels */}
      {[
        [-1.6, 0.45, 1.05],
        [-1.6, 0.45, -1.05],
        [1.5, 0.45, 1.05],
        [1.5, 0.45, -1.05],
      ].map((w, i) => (
        <mesh key={i} position={w as [number, number, number]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.45, 0.45, 0.35, 14]} />
          <NoiseMaterial kind="asphalt" color="#111827" roughness={0.9} />
        </mesh>
      ))}
    </group>
  );
};

/** Glowing 3D lightning bolts for super-speed trail */
export const LightningTrailProp: React.FC<{
  position: [number, number, number];
  count?: number;
}> = ({position, count = 4}) => {
  const frame = useCurrentFrame();
  return (
    <group position={position}>
      {Array.from({length: count}).map((_, i) => {
        const pulse = 1.6 + Math.sin(frame * 0.45 + i * 1.1) * 0.9;
        return (
          <group key={i} position={[-i * 1.4, 1.3 + (i % 2) * 0.5, (i % 2 === 0 ? 0.3 : -0.3)]}>
            <mesh rotation={[0, 0, 0.45]}>
              <boxGeometry args={[0.18, 1.1, 0.18]} />
              <meshStandardMaterial color="#fef08a" emissive="#facc15" emissiveIntensity={pulse} />
            </mesh>
            <mesh position={[0.22, -0.45, 0]} rotation={[0, 0, -0.5]}>
              <boxGeometry args={[0.16, 0.95, 0.16]} />
              <meshStandardMaterial color="#fef08a" emissive="#eab308" emissiveIntensity={pulse} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
};

/** Baker's blazing fireball & toasted bread table */
export const BakerFireballProp: React.FC<{position: [number, number, number]}> = ({position}) => {
  const frame = useCurrentFrame();
  const flick = 1 + Math.sin(frame * 0.5) * 0.14;
  return (
    <group position={position}>
      {/* Wooden bakery table */}
      <mesh position={[0, 0.75, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.2, 1.5, 1.2]} />
        <NoiseMaterial kind="wood" color="#92400e" repeat={[2, 2]} roughness={0.8} />
      </mesh>
      {/* Toasted bread loaves */}
      {[-0.45, 0.35].map((bx, i) => (
        <mesh key={i} position={[bx, 1.65, 0.1]} castShadow>
          <boxGeometry args={[0.55, 0.32, 0.38]} />
          <NoiseMaterial kind="stucco" color="#d97706" roughness={0.85} />
        </mesh>
      ))}
      {/* Hovering fireball orb */}
      <mesh position={[0.1, 2.65, 0.3]} scale={[flick, flick, flick]}>
        <sphereGeometry args={[0.42, 16, 16]} />
        <meshStandardMaterial color="#fb923c" emissive="#ea580c" emissiveIntensity={2.8} />
      </mesh>
      <pointLight position={[0.1, 2.65, 0.4]} color="#f97316" intensity={18} distance={8} />
    </group>
  );
};

/** Silver spoon that bends dynamically */
export const BentSpoonProp: React.FC<{
  position: [number, number, number];
  bendAmount?: number;
}> = ({position, bendAmount = 0.7}) => {
  return (
    <group position={position} rotation={[0, 0, 0.15]}>
      {/* Lower handle */}
      <mesh position={[0, 0, 0]} castShadow>
        <cylinderGeometry args={[0.05, 0.06, 0.65, 10]} />
        <NoiseMaterial kind="metal" color="#e2e8f0" metalness={0.92} roughness={0.15} />
      </mesh>
      {/* Bent upper neck & spoon bowl */}
      <group position={[0, 0.32, 0]} rotation={[bendAmount, 0, 0]}>
        <mesh position={[0, 0.25, 0]} castShadow>
          <cylinderGeometry args={[0.045, 0.05, 0.5, 10]} />
          <NoiseMaterial kind="metal" color="#f1f5f9" metalness={0.94} roughness={0.14} />
        </mesh>
        <mesh position={[0, 0.56, 0.03]} scale={[1.2, 1.5, 0.45]} castShadow>
          <sphereGeometry args={[0.14, 12, 12]} />
          <NoiseMaterial kind="metal" color="#f8fafc" metalness={0.95} roughness={0.12} />
        </mesh>
      </group>
    </group>
  );
};

/** Towering Titanium Rogue Robot that can twist into a pretzel! */
export const RogueMetalRobotProp: React.FC<{
  position: [number, number, number];
  pretzelProgress?: number;
}> = ({position, pretzelProgress = 0}) => {
  const frame = useCurrentFrame();
  const p = Math.max(0, Math.min(1, pretzelProgress));
  const twist = p * Math.PI * 1.45;
  const squashY = 1 - p * 0.32;
  const visorPulse = 2.0 + Math.sin(frame * 0.35) * 0.8;

  return (
    <group position={position} scale={[1 + p * 0.15, squashY, 1 + p * 0.15]}>
      {/* Heavy legs */}
      <mesh position={[-1.05, 1.5, 0]} rotation={[0, 0, p * 0.55]} castShadow>
        <boxGeometry args={[1.0, 3.0, 1.1]} />
        <NoiseMaterial kind="metal" color="#475569" metalness={0.88} roughness={0.26} />
      </mesh>
      <mesh position={[1.05, 1.5, 0]} rotation={[0, 0, -p * 0.55]} castShadow>
        <boxGeometry args={[1.0, 3.0, 1.1]} />
        <NoiseMaterial kind="metal" color="#475569" metalness={0.88} roughness={0.26} />
      </mesh>
      {/* Twisted upper torso */}
      <group position={[0, 4.3, 0]} rotation={[p * 0.5, twist, p * 0.35]}>
        <mesh castShadow>
          <boxGeometry args={[3.2, 2.8, 1.8]} />
          <NoiseMaterial kind="metal" color="#64748b" metalness={0.9} roughness={0.22} />
        </mesh>
        {/* Chest core */}
        <mesh position={[0, 0.1, 0.94]}>
          <cylinderGeometry args={[0.5, 0.5, 0.15, 16]} />
          <meshStandardMaterial
            color={p > 0.5 ? '#38bdf8' : '#ef4444'}
            emissive={p > 0.5 ? '#0284c7' : '#dc2626'}
            emissiveIntensity={visorPulse}
          />
        </mesh>
        {/* Left & Right Robot Arms */}
        <mesh position={[-2.2, -0.2, p * 0.9]} rotation={[p * 1.1, 0, -0.25 - p * 0.9]} castShadow>
          <boxGeometry args={[0.9, 2.7, 0.9]} />
          <NoiseMaterial kind="metal" color="#334155" metalness={0.85} roughness={0.28} />
        </mesh>
        <mesh position={[2.2, -0.2, -p * 0.9]} rotation={[-p * 1.1, 0, 0.25 + p * 0.9]} castShadow>
          <boxGeometry args={[0.9, 2.7, 0.9]} />
          <NoiseMaterial kind="metal" color="#334155" metalness={0.85} roughness={0.28} />
        </mesh>
        {/* Robot Head + Red Visor */}
        <group position={[0, 2.1, 0]} rotation={[0, -twist * 0.4, p * 0.4]}>
          <mesh castShadow>
            <boxGeometry args={[1.7, 1.4, 1.5]} />
            <NoiseMaterial kind="metal" color="#94a3b8" metalness={0.9} roughness={0.2} />
          </mesh>
          <mesh position={[0, 0.1, 0.78]}>
            <boxGeometry args={[1.25, 0.35, 0.1]} />
            <meshStandardMaterial
              color="#ef4444"
              emissive="#ef4444"
              emissiveIntensity={p > 0.6 ? 0.3 : visorPulse}
            />
          </mesh>
        </group>
      </group>
    </group>
  );
};

/** 3D Pickle Jar with shiny metal lid for the comedic finale */
export const PickleJarProp: React.FC<{
  position: [number, number, number];
  lidOpen?: boolean;
}> = ({position, lidOpen = false}) => {
  return (
    <group position={position}>
      <mesh position={[0, 0.35, 0]} castShadow>
        <cylinderGeometry args={[0.28, 0.28, 0.65, 16]} />
        <meshStandardMaterial color="#4ade80" transparent opacity={0.78} roughness={0.15} />
      </mesh>
      <mesh
        position={[lidOpen ? 0.35 : 0, lidOpen ? 0.85 : 0.7, 0]}
        rotation={[lidOpen ? 0.5 : 0, 0, lidOpen ? -0.4 : 0]}
        castShadow
      >
        <cylinderGeometry args={[0.29, 0.29, 0.14, 16]} />
        <NoiseMaterial kind="metal" color="#eab308" metalness={0.85} roughness={0.2} />
      </mesh>
    </group>
  );
};
