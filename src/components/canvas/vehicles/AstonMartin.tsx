"use client";

import { RoundedBox } from "@react-three/drei";

/**
 * Aston Martin — long elegant GT silhouette.
 * British Racing Green. Long hood, low cabin set rearward.
 * Mesh count: ~18
 */
export function AstonMartin({
  position = [0, 0, 0],
  scale = 1,
}: {
  position?: [number, number, number];
  scale?: number;
}) {
  const BODY = "#0a3a2a";
  const DARK = "#041a12";
  const wheels: Array<[number, number, number]> = [
    [-1.0, 0.32, 1.45],
    [1.0, 0.32, 1.45],
    [-1.0, 0.32, -1.45],
    [1.0, 0.32, -1.45],
  ];

  return (
    <group position={position} scale={scale}>
      {/* Long main body */}
      <RoundedBox
        args={[2.15, 0.5, 4.4]}
        radius={0.24}
        smoothness={4}
        castShadow
        receiveShadow
        position={[0, 0.5, 0]}
      >
        <meshPhysicalMaterial
          color={BODY}
          metalness={0.85}
          roughness={0.18}
          clearcoat={1}
          clearcoatRoughness={0.05}
          transparent
        />
      </RoundedBox>

      {/* Lower skirt */}
      <RoundedBox
        args={[2.05, 0.22, 4.25]}
        radius={0.08}
        smoothness={3}
        position={[0, 0.2, 0]}
      >
        <meshPhysicalMaterial color={DARK} metalness={0.6} roughness={0.4} transparent />
      </RoundedBox>

      {/* Long hood riser */}
      <RoundedBox
        args={[1.85, 0.08, 1.9]}
        radius={0.04}
        smoothness={3}
        position={[0, 0.78, 1.05]}
      >
        <meshPhysicalMaterial
          color={BODY}
          metalness={0.85}
          roughness={0.18}
          clearcoat={1}
          transparent
        />
      </RoundedBox>

      {/* Cabin set rearward, low + sleek */}
      <RoundedBox
        args={[1.55, 0.5, 1.7]}
        radius={0.22}
        smoothness={4}
        castShadow
        position={[0, 0.93, -0.55]}
      >
        <meshPhysicalMaterial
          color="#0a0a0a"
          metalness={0.4}
          roughness={0.1}
          clearcoat={1}
          transparent
        />
      </RoundedBox>

      {/* Rear deck */}
      <RoundedBox
        args={[1.95, 0.12, 1.2]}
        radius={0.08}
        smoothness={3}
        position={[0, 0.78, -1.55]}
      >
        <meshPhysicalMaterial
          color={BODY}
          metalness={0.85}
          roughness={0.18}
          clearcoat={1}
          transparent
        />
      </RoundedBox>

      {/* Front grille */}
      <RoundedBox
        args={[0.9, 0.28, 0.08]}
        radius={0.04}
        smoothness={2}
        position={[0, 0.5, 2.18]}
      >
        <meshPhysicalMaterial color="#020202" metalness={0.7} roughness={0.5} transparent />
      </RoundedBox>

      {/* LEDs front L/R */}
      <mesh position={[-0.78, 0.6, 2.18]}>
        <boxGeometry args={[0.4, 0.07, 0.04]} />
        <meshStandardMaterial
          color="#ffffff"
          emissive="#cfe9ff"
          emissiveIntensity={2.5}
          transparent
        />
      </mesh>
      <mesh position={[0.78, 0.6, 2.18]}>
        <boxGeometry args={[0.4, 0.07, 0.04]} />
        <meshStandardMaterial
          color="#ffffff"
          emissive="#cfe9ff"
          emissiveIntensity={2.5}
          transparent
        />
      </mesh>

      {/* Rear LED strip */}
      <mesh position={[0, 0.6, -2.18]}>
        <boxGeometry args={[1.5, 0.05, 0.04]} />
        <meshStandardMaterial
          color="#ff2030"
          emissive="#ff2030"
          emissiveIntensity={1.6}
          transparent
        />
      </mesh>

      {/* Wheels */}
      {wheels.map((pos, i) => (
        <group key={i} position={pos} rotation={[0, 0, Math.PI / 2]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.34, 0.34, 0.26, 20]} />
            <meshPhysicalMaterial
              color="#070707"
              metalness={0.3}
              roughness={0.7}
              transparent
            />
          </mesh>
          <mesh>
            <cylinderGeometry args={[0.18, 0.18, 0.28, 14]} />
            <meshPhysicalMaterial
              color="#a8a8a8"
              metalness={0.95}
              roughness={0.2}
              transparent
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}
