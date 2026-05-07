"use client";

import { RoundedBox } from "@react-three/drei";

/**
 * Porsche 911 — silhouette ramassée, arrière fuyant rond.
 * Crayon Grey. Mesh count: ~18
 */
export function Porsche({
  position = [0, 0, 0],
  scale = 1,
}: {
  position?: [number, number, number];
  scale?: number;
}) {
  const BODY = "#6e6e6e";
  const wheels: Array<[number, number, number]> = [
    [-1.0, 0.32, 1.25],
    [1.0, 0.32, 1.25],
    [-1.0, 0.32, -1.25],
    [1.0, 0.32, -1.25],
  ];

  return (
    <group position={position} scale={scale}>
      {/* Compact main body */}
      <RoundedBox
        args={[2.1, 0.6, 3.8]}
        radius={0.32}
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

      {/* Iconic round rear (wider radius, set rear) */}
      <RoundedBox
        args={[2.15, 0.65, 1.6]}
        radius={0.42}
        smoothness={4}
        castShadow
        position={[0, 0.55, -1.05]}
      >
        <meshPhysicalMaterial
          color={BODY}
          metalness={0.85}
          roughness={0.18}
          clearcoat={1}
          transparent
        />
      </RoundedBox>

      {/* Sloping roof / cabin (911 fastback profile) */}
      <RoundedBox
        args={[1.7, 0.55, 2.3]}
        radius={0.3}
        smoothness={4}
        castShadow
        position={[0, 0.95, -0.2]}
      >
        <meshPhysicalMaterial
          color="#0a0a0a"
          metalness={0.4}
          roughness={0.1}
          clearcoat={1}
          transparent
        />
      </RoundedBox>

      {/* Short hood */}
      <RoundedBox
        args={[1.75, 0.08, 1.0]}
        radius={0.04}
        smoothness={3}
        position={[0, 0.82, 1.25]}
      >
        <meshPhysicalMaterial
          color={BODY}
          metalness={0.85}
          roughness={0.18}
          clearcoat={1}
          transparent
        />
      </RoundedBox>

      {/* Lower skirt */}
      <RoundedBox
        args={[2.0, 0.2, 3.65]}
        radius={0.08}
        smoothness={3}
        position={[0, 0.2, 0]}
      >
        <meshPhysicalMaterial color="#0a0a0a" metalness={0.5} roughness={0.5} transparent />
      </RoundedBox>

      {/* Ducktail spoiler */}
      <RoundedBox
        args={[1.9, 0.06, 0.35]}
        radius={0.03}
        smoothness={2}
        position={[0, 0.95, -1.7]}
      >
        <meshPhysicalMaterial
          color={BODY}
          metalness={0.85}
          roughness={0.2}
          transparent
        />
      </RoundedBox>

      {/* Round headlights — iconic 911 */}
      <mesh position={[-0.78, 0.68, 1.78]} rotation={[0, 0, 0]}>
        <cylinderGeometry args={[0.16, 0.16, 0.06, 24]} />
        <meshStandardMaterial
          color="#ffffff"
          emissive="#e8f4ff"
          emissiveIntensity={2.6}
          transparent
        />
      </mesh>
      <mesh position={[0.78, 0.68, 1.78]} rotation={[0, 0, 0]}>
        <cylinderGeometry args={[0.16, 0.16, 0.06, 24]} />
        <meshStandardMaterial
          color="#ffffff"
          emissive="#e8f4ff"
          emissiveIntensity={2.6}
          transparent
        />
      </mesh>

      {/* Rear LED bar */}
      <mesh position={[0, 0.68, -1.85]}>
        <boxGeometry args={[1.7, 0.05, 0.04]} />
        <meshStandardMaterial color="#ff2030" emissive="#ff2030" emissiveIntensity={1.8} transparent />
      </mesh>

      {/* Wheels */}
      {wheels.map((pos, i) => (
        <group key={i} position={pos} rotation={[0, 0, Math.PI / 2]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.34, 0.34, 0.3, 20]} />
            <meshPhysicalMaterial color="#070707" metalness={0.3} roughness={0.7} transparent />
          </mesh>
          <mesh>
            <cylinderGeometry args={[0.2, 0.2, 0.32, 14]} />
            <meshPhysicalMaterial color="#c0c0c0" metalness={0.95} roughness={0.2} transparent />
          </mesh>
        </group>
      ))}
    </group>
  );
}
