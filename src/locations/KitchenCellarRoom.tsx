import React from 'react';
import {NoiseMaterial} from '../materials/robloxMaterials';
import {VintageRadioProp} from '../components/MidnightRadioProps';

export const KitchenCellarRoom: React.FC<{
  mode: 'kitchen' | 'cellar';
  sunrise?: boolean;
  radioActive?: boolean;
}> = ({mode, sunrise = false, radioActive = true}) => {
  if (mode === 'cellar') {
    return (
      <group>
        <ambientLight intensity={sunrise ? 0.95 : 0.35} color={sunrise ? '#fde68a' : '#94a3b8'} />
        <directionalLight
          position={[4, 9, 6]}
          intensity={sunrise ? 2.4 : 0.7}
          color={sunrise ? '#fcd34d' : '#64748b'}
          castShadow
        />
        {sunrise && (
          <pointLight position={[0, 7, -3]} color="#fef08a" intensity={45} distance={24} />
        )}

        {/* Concrete cellar floor */}
        <mesh position={[0, 0, -5]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <planeGeometry args={[22, 22]} />
          <NoiseMaterial kind="concrete" color="#334155" repeat={[6, 6]} roughness={0.92} />
        </mesh>

        {/* Back stone/brick cellar wall */}
        <mesh position={[0, 5, -11]} receiveShadow>
          <boxGeometry args={[22, 10, 0.5]} />
          <NoiseMaterial kind="brick" color="#1e293b" repeat={[6, 3]} roughness={0.95} />
        </mesh>

        {/* Left & Right cellar walls */}
        <mesh position={[-9.5, 5, -5]} receiveShadow>
          <boxGeometry args={[0.5, 10, 20]} />
          <NoiseMaterial kind="concrete" color="#1e293b" repeat={[5, 3]} roughness={0.95} />
        </mesh>
        <mesh position={[9.5, 5, -5]} receiveShadow>
          <boxGeometry args={[0.5, 10, 20]} />
          <NoiseMaterial kind="concrete" color="#1e293b" repeat={[5, 3]} roughness={0.95} />
        </mesh>

        {/* Wooden cellar door on back-right + Heavy shelf shoved against it */}
        <mesh position={[4.5, 2.8, -10.6]} castShadow>
          <boxGeometry args={[2.6, 5.2, 0.2]} />
          <NoiseMaterial kind="wood" color="#451a03" repeat={[1, 2]} roughness={0.88} />
        </mesh>
        <group position={[4.5, 2.1, -9.8]} rotation={[0, 0.08, 0]}>
          <mesh castShadow>
            <boxGeometry args={[3.0, 4.2, 0.9]} />
            <NoiseMaterial kind="wood" color="#78350f" repeat={[2, 2]} roughness={0.85} />
          </mesh>
        </group>

        {/* Pile of warm blankets on the cellar floor */}
        <mesh position={[0, 0.22, -6.2]} receiveShadow>
          <boxGeometry args={[6.4, 0.3, 3.2]} />
          <NoiseMaterial kind="stucco" color="#1d4ed8" repeat={[3, 2]} roughness={0.92} />
        </mesh>
      </group>
    );
  }

  return (
    <group>
      <ambientLight intensity={0.42} color="#93c5fd" />
      <directionalLight position={[3, 8, 5]} intensity={0.85} color="#fde68a" castShadow />

      {/* Kitchen wood floor */}
      <mesh position={[0, 0, -5]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[22, 22]} />
        <NoiseMaterial kind="wood" color="#5c3a21" repeat={[6, 6]} roughness={0.82} />
      </mesh>

      {/* Kitchen back wall */}
      <mesh position={[0, 5, -11]} receiveShadow>
        <boxGeometry args={[22, 10, 0.5]} />
        <NoiseMaterial kind="stucco" color="#334155" repeat={[5, 3]} roughness={0.88} />
      </mesh>

      {/* Left & Right walls */}
      <mesh position={[-9.5, 5, -5]} receiveShadow>
        <boxGeometry args={[0.5, 10, 20]} />
        <NoiseMaterial kind="stucco" color="#1e293b" repeat={[5, 3]} roughness={0.9} />
      </mesh>
      <mesh position={[9.5, 5, -5]} receiveShadow>
        <boxGeometry args={[0.5, 10, 20]} />
        <NoiseMaterial kind="stucco" color="#1e293b" repeat={[5, 3]} roughness={0.9} />
      </mesh>

      {/* Night window on back wall */}
      <mesh position={[-4.5, 4.8, -10.65]}>
        <boxGeometry args={[3.2, 2.6, 0.15]} />
        <meshStandardMaterial color="#0f172a" emissive="#1e3a8a" emissiveIntensity={0.65} />
      </mesh>

      {/* Kitchen Table */}
      <group position={[0, 0, -6.4]}>
        <mesh position={[0, 1.55, 0]} castShadow receiveShadow>
          <boxGeometry args={[4.4, 0.24, 2.4]} />
          <NoiseMaterial kind="wood" color="#78350f" repeat={[3, 2]} roughness={0.78} />
        </mesh>
        {[
          [-1.9, 0.75, -0.95],
          [1.9, 0.75, -0.95],
          [-1.9, 0.75, 0.95],
          [1.9, 0.75, 0.95],
        ].map((leg, i) => (
          <mesh key={i} position={leg as [number, number, number]} castShadow>
            <boxGeometry args={[0.22, 1.5, 0.22]} />
            <NoiseMaterial kind="wood" color="#451a03" roughness={0.82} />
          </mesh>
        ))}
        {/* Vintage Radio centered on the kitchen table */}
        <VintageRadioProp position={[0, 1.68, 0]} active={radioActive} />
      </group>
    </group>
  );
};
