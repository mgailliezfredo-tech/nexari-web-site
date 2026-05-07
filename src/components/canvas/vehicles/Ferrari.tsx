"use client";

import { RoundedBox } from "@react-three/drei";

/**
 * Ferrari — V12 frontale agressive, museau pointu, gros capot.
 * Rosso Corsa. Mesh count: ~18
 */
export function Ferrari({
  position = [0, 0, 0],
  scale = 1,
}: {
  position?: [number, number, number];
  scale?: number;
}) {
  const BODY = "#cc0000";
  const DARK = "#3a0000";
  const wheels: Array<[number, number, number]> = [
    [-1.05, 0.32, 1.4],
    [1.05, 0.32, 1.4],
    [-1.05, 0.32, -1.4],
    [1.05, 0.32, -1.4],
  ];

  return (
    <group position={position} scale={scale}>
      {/* Main body */}
      <RoundedBox
        args={[2.25, 0.55, 4.1]}
        radius={0.22}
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

      {/* Massive front hood riser */}
      <RoundedBox
        args={[2.0, 0.18, 1.7]}
        radius={0.12}
        smoothness={4}
        castShadow
        position={[0, 0.78, 1.0]}
      >
        <meshPhysicalMaterial
          color={BODY}
          metalness={0.85}
          roughness={0.18}
          clearcoat={1}
          transparent
        />
      </RoundedBox>

      {/* Pointed nose tip */}
      <RoundedBox
        args={[1.2, 0.32, 0.6]}
        radius={0.16}
        smoothness={4}
        position={[0, 0.5, 2.2]}
      >
        <meshPhysicalMaterial
          color={BODY}
          metalness={0.85}
          roughness={0.18}
          clearcoat={1}
          transparent
        />
      </RoundedBox>

      {/* Front splitter */}
      <RoundedBox
        args={[2.0, 0.08, 0.3]}
        radius={0.03}
        smoothness={2}
        position={[0, 0.22, 2.05]}
      >
        <meshPhysicalMaterial color="#050505" metalness={0.6} roughness={0.4} transparent />
      </RoundedBox>

      {/* Cabin */}
      <RoundedBox
        args={[1.65, 0.55, 1.8]}
        radius={0.2}
        smoothness={4}
        castShadow
        position={[0, 0.97, -0.25]}
      >
        <meshPhysicalMaterial
          color="#0a0a0a"
          metalness={0.4}
          roughness={0.1}
          clearcoat={1}
          transparent
        />
      </RoundedBox>

      {/* Rear engine cover */}
      <RoundedBox
        args={[1.95, 0.18, 1.2]}
        radius={0.1}
        smoothness={3}
        position={[0, 0.78, -1.45]}
      >
        <meshPhysicalMaterial color={DARK} metalness={0.7} roughness={0.3} transparent />
      </RoundedBox>

      {/* Lower skirt */}
      <RoundedBox
        args={[2.15, 0.2, 3.95]}
        radius={0.06}
        smoothness={3}
        position={[0, 0.18, 0]}
      >
        <meshPhysicalMaterial color="#0a0a0a" metalness={0.5} roughness={0.5} transparent />
      </RoundedBox>

      {/* LEDs */}
      <mesh position={[-0.72, 0.6, 2.45]}>
        <boxGeometry args={[0.32, 0.08, 0.04]} />
        <meshStandardMaterial
          color="#ffffff"
          emissive="#fff4d0"
          emissiveIntensity={2.8}
          transparent
        />
      </mesh>
      <mesh position={[0.72, 0.6, 2.45]}>
        <boxGeometry args={[0.32, 0.08, 0.04]} />
        <meshStandardMaterial
          color="#ffffff"
          emissive="#fff4d0"
          emissiveIntensity={2.8}
          transparent
        />
      </mesh>

      {/* Quad rear lights */}
      <mesh position={[-0.55, 0.65, -2.05]}>
        <cylinderGeometry args={[0.08, 0.08, 0.04, 16]} />
        <meshStandardMaterial color="#ff0010" emissive="#ff0010" emissiveIntensity={2} transparent />
      </mesh>
      <mesh position={[0.55, 0.65, -2.05]}>
        <cylinderGeometry args={[0.08, 0.08, 0.04, 16]} />
        <meshStandardMaterial color="#ff0010" emissive="#ff0010" emissiveIntensity={2} transparent />
      </mesh>

      {/* Wheels */}
      {wheels.map((pos, i) => (
        <group key={i} position={pos} rotation={[0, 0, Math.PI / 2]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.36, 0.36, 0.28, 20]} />
            <meshPhysicalMaterial color="#060606" metalness={0.3} roughness={0.7} transparent />
          </mesh>
          <mesh>
            <cylinderGeometry args={[0.2, 0.2, 0.3, 14]} />
            <meshPhysicalMaterial color="#bbbbbb" metalness={0.95} roughness={0.2} transparent />
          </mesh>
        </group>
      ))}
    </group>
  );
}
