import React from 'react';
import {RealTextureMaterial} from '../materials/robloxMaterials';
import {VintageRadioProp} from '../components/MidnightRadioProps';

export const KitchenCellarRoom: React.FC<{
  mode: 'kitchen' | 'cellar';
  sunrise?: boolean;
  radioActive?: boolean;
}> = ({mode, sunrise = false, radioActive = true}) => {
  if (mode === 'cellar') {
    return (
      <group>
        <ambientLight intensity={sunrise ? 1.1 : 0.85} color={sunrise ? '#fde68a' : '#94a3b8'} />
        <directionalLight
          position={[4, 9, 6]}
          intensity={sunrise ? 2.4 : 1.15}
          color={sunrise ? '#fcd34d' : '#cbd5e1'}
          castShadow
        />
        {!sunrise && (
          <pointLight position={[0, 4.8, -3.5]} color="#e2e8f0" intensity={28} distance={22} />
        )}
        {sunrise && (
          <pointLight position={[0, 7, -3]} color="#fef08a" intensity={45} distance={24} />
        )}

        {/* Concrete cellar floor — real scanned texture */}
        <mesh position={[0, 0, -5]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <planeGeometry args={[22, 22]} />
          <RealTextureMaterial surface="concrete" color="#334155" repeat={[6, 6]} roughness={0.92} />
        </mesh>

        {/* Back brick cellar wall — real brick texture + normal */}
        <mesh position={[0, 5, -11]} receiveShadow>
          <boxGeometry args={[22, 10, 0.5]} />
          <RealTextureMaterial surface="brick" color="#1e293b" repeat={[8, 3]} roughness={0.95} normalScale={0.8} />
        </mesh>

        {/* Left & Right cellar walls */}
        <mesh position={[-9.5, 5, -5]} receiveShadow>
          <boxGeometry args={[0.5, 10, 20]} />
          <RealTextureMaterial surface="concrete" color="#1e293b" repeat={[5, 3]} roughness={0.95} />
        </mesh>
        <mesh position={[9.5, 5, -5]} receiveShadow>
          <boxGeometry args={[0.5, 10, 20]} />
          <RealTextureMaterial surface="concrete" color="#1e293b" repeat={[5, 3]} roughness={0.95} />
        </mesh>

        {/* Wooden cellar door on back-right + Heavy shelf shoved against it */}
        <mesh position={[4.5, 2.8, -10.6]} castShadow>
          <boxGeometry args={[2.6, 5.2, 0.2]} />
          <RealTextureMaterial surface="planks" color="#451a03" repeat={[1, 2]} roughness={0.88} normalScale={0.5} />
        </mesh>
        <group position={[4.5, 2.1, -9.8]} rotation={[0, 0.08, 0]}>
          <mesh castShadow>
            <boxGeometry args={[3.0, 4.2, 0.9]} />
            <RealTextureMaterial surface="wood" color="#78350f" repeat={[2, 2]} roughness={0.85} />
          </mesh>
        </group>

        {/* Pile of warm blankets on the cellar floor — fabric texture */}
        <mesh position={[0, 0.22, -6.2]} receiveShadow>
          <boxGeometry args={[6.4, 0.3, 3.2]} />
          <RealTextureMaterial surface="fabric" color="#1d4ed8" repeat={[3, 2]} roughness={0.92} normalScale={0.4} />
        </mesh>
      </group>
    );
  }

  return (
    <group>
      <ambientLight intensity={0.75} color="#93c5fd" />
      <directionalLight position={[3, 8, 5]} intensity={1.15} color="#fde68a" castShadow />
      <pointLight position={[0, 4.5, -3.5]} color="#fed7aa" intensity={18} distance={18} />

      {/* Kitchen wood floor — real planks texture */}
      <mesh position={[0, 0, -5]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[22, 22]} />
        <RealTextureMaterial surface="planks" color="#5c3a21" repeat={[6, 6]} roughness={0.82} normalScale={0.6} />
      </mesh>

      {/* Kitchen back wall — stone tiles */}
      <mesh position={[0, 5, -11]} receiveShadow>
        <boxGeometry args={[22, 10, 0.5]} />
        <RealTextureMaterial surface="tiles" color="#334155" repeat={[7, 3]} roughness={0.75} normalScale={0.7} />
      </mesh>

      {/* Left & Right walls — concrete */}
      <mesh position={[-9.5, 5, -5]} receiveShadow>
        <boxGeometry args={[0.5, 10, 20]} />
        <RealTextureMaterial surface="concrete" color="#1e293b" repeat={[5, 3]} roughness={0.9} />
      </mesh>
      <mesh position={[9.5, 5, -5]} receiveShadow>
        <boxGeometry args={[0.5, 10, 20]} />
        <RealTextureMaterial surface="concrete" color="#1e293b" repeat={[5, 3]} roughness={0.9} />
      </mesh>

      {/* Night window on back wall */}
      <mesh position={[-4.5, 4.8, -10.65]}>
        <boxGeometry args={[3.2, 2.6, 0.15]} />
        <meshStandardMaterial color="#0f172a" emissive="#1e3a8a" emissiveIntensity={0.65} />
      </mesh>

      {/* Kitchen Table — real wood texture */}
      <group position={[0, 0, -6.4]}>
        <mesh position={[0, 1.55, 0]} castShadow receiveShadow>
          <boxGeometry args={[4.4, 0.24, 2.4]} />
          <RealTextureMaterial surface="wood" color="#78350f" repeat={[3, 2]} roughness={0.78} normalScale={0.5} />
        </mesh>
        {[
          [-1.9, 0.75, -0.95],
          [1.9, 0.75, -0.95],
          [-1.9, 0.75, 0.95],
          [1.9, 0.75, 0.95],
        ].map((leg, i) => (
          <mesh key={i} position={leg as [number, number, number]} castShadow>
            <boxGeometry args={[0.22, 1.5, 0.22]} />
            <RealTextureMaterial surface="wood" color="#451a03" roughness={0.82} />
          </mesh>
        ))}
        {/* Vintage Radio centered on the kitchen table */}
        <VintageRadioProp position={[0, 1.68, 0]} active={radioActive} />
      </group>
    </group>
  );
};
