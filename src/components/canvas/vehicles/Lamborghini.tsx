"use client";

import { RoundedBox } from "@react-three/drei";

/**
 * Lamborghini — wedge low+wide, angles tranchants, plate.
 * Giallo Orion. Mesh count: ~18
 */
export function Lamborghini({
  position = [0, 0, 0],
  scale = 1,
}: {
  position?: [number, number, number];
  scale?: number;
}) {
  const BODY = "#f4c724";
  const DARK = "#1a1100";
  const wheels: Array<[number, number, number]> = [
    [-1.15, 0.3, 1.45],
    [1.15, 0.3, 1.45],
    [-1.15, 0.3, -1.45],
    [1.15, 0.3, -1.45],
  ];

  return (
    <group position={position} scale={scale}>
      {/* Wide flat main wedge */}
      <RoundedBox
        args={[2.4, 0.38, 4.2]}
        radius={0.06}
        smoothness={2}
        castShadow
        receiveShadow
        position={[0, 0.42, 0]}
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

      {/* Sharp angled hood (thin slab forward) */}
      <RoundedBox
        args={[2.2, 0.1, 1.7]}
        radius={0.03}
        smoothness={2}
        position={[0, 0.62, 1.1]}
      >
        <meshPhysicalMaterial
          color={BODY}
          metalness={0.85}
          roughness={0.18}
          clearcoat={1}
          transparent
        />
      </RoundedBox>

      {/* Cabin — pyramidal sharp */}
      <RoundedBox
        args={[1.7, 0.42, 1.7]}
        radius={0.04}
        smoothness={2}
        castShadow
        position={[0, 0.85, -0.15]}
      >
        <meshPhysicalMaterial
          color="#050505"
          metalness={0.4}
          roughness={0.1}
          clearcoat={1}
          transparent
        />
      </RoundedBox>

      {/* Roof slab (sharper, lower) */}
      <RoundedBox
        args={[1.4, 0.08, 1.0]}
        radius={0.02}
        smoothness={2}
        position={[0, 1.08, -0.2]}
      >
        <meshPhysicalMaterial
          color="#050505"
          metalness={0.6}
          roughness={0.2}
          transparent
        />
      </RoundedBox>

      {/* Rear engine deck (flat hexagonal feel) */}
      <RoundedBox
        args={[2.2, 0.1, 1.4]}
        radius={0.03}
        smoothness={2}
        position={[0, 0.65, -1.45]}
      >
        <meshPhysicalMaterial color={DARK} metalness={0.7} roughness={0.4} transparent />
      </RoundedBox>

      {/* Side air intakes L/R */}
      <RoundedBox
        args={[0.18, 0.22, 0.9]}
        radius={0.04}
        smoothness={2}
        position={[-1.22, 0.5, -0.6]}
      >
        <meshPhysicalMaterial color="#020202" metalness={0.5} roughness={0.6} transparent />
      </RoundedBox>
      <RoundedBox
        args={[0.18, 0.22, 0.9]}
        radius={0.04}
        smoothness={2}
        position={[1.22, 0.5, -0.6]}
      >
        <meshPhysicalMaterial color="#020202" metalness={0.5} roughness={0.6} transparent />
      </RoundedBox>

      {/* Front splitter */}
      <RoundedBox
        args={[2.3, 0.06, 0.3]}
        radius={0.02}
        smoothness={2}
        position={[0, 0.18, 2.0]}
      >
        <meshPhysicalMaterial color="#020202" metalness={0.6} roughness={0.5} transparent />
      </RoundedBox>

      {/* Y-shaped LED — represented as 2 angular bars */}
      <mesh position={[-0.7, 0.5, 2.05]} rotation={[0, 0, 0.4]}>
        <boxGeometry args={[0.32, 0.06, 0.04]} />
        <meshStandardMaterial color="#ffffff" emissive="#dff5ff" emissiveIntensity={3} transparent />
      </mesh>
      <mesh position={[0.7, 0.5, 2.05]} rotation={[0, 0, -0.4]}>
        <boxGeometry args={[0.32, 0.06, 0.04]} />
        <meshStandardMaterial color="#ffffff" emissive="#dff5ff" emissiveIntensity={3} transparent />
      </mesh>

      {/* Rear hex LED */}
      <mesh position={[0, 0.55, -2.1]}>
        <boxGeometry args={[1.8, 0.06, 0.04]} />
        <meshStandardMaterial color="#ff3010" emissive="#ff3010" emissiveIntensity={2} transparent />
      </mesh>

      {/* Wheels */}
      {wheels.map((pos, i) => (
        <group key={i} position={pos} rotation={[0, 0, Math.PI / 2]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.36, 0.36, 0.32, 20]} />
            <meshPhysicalMaterial color="#050505" metalness={0.3} roughness={0.7} transparent />
          </mesh>
          <mesh>
            <cylinderGeometry args={[0.21, 0.21, 0.34, 14]} />
            <meshPhysicalMaterial color="#1a1a1a" metalness={0.95} roughness={0.25} transparent />
          </mesh>
        </group>
      ))}
    </group>
  );
}
