"use client";

import { MeshReflectorMaterial } from "@react-three/drei";

interface StudioProps {
  /** Disable expensive reflector on low-tier devices */
  reflective?: boolean;
}

/**
 * Showroom environment: reflective floor + cinema 3-point lighting +
 * gradient background. Reflector resolution capped at 512.
 */
export function Studio({ reflective = true }: StudioProps) {
  return (
    <group>
      {/* Gradient background via large sphere (cheap, no env map) */}
      <mesh>
        <sphereGeometry args={[50, 16, 16]} />
        <meshBasicMaterial color="#f4f5f7" side={1} />
      </mesh>

      {/* Reflective floor */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0, 0]}
        receiveShadow
      >
        <planeGeometry args={[40, 40]} />
        {reflective ? (
          <MeshReflectorMaterial
            resolution={512}
            mixBlur={1}
            mixStrength={2.5}
            blur={[300, 100]}
            mirror={0.6}
            color="#e8e9ec"
            metalness={0.4}
            roughness={0.6}
          />
        ) : (
          <meshStandardMaterial color="#e8e9ec" roughness={0.7} metalness={0.2} />
        )}
      </mesh>

      {/* Soft shadow catcher slightly above floor */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0.001, 0]}
        receiveShadow
      >
        <circleGeometry args={[3, 32]} />
        <shadowMaterial opacity={0.35} />
      </mesh>

      {/* Key light */}
      <spotLight
        position={[6, 8, 4]}
        angle={0.5}
        penumbra={0.6}
        intensity={2.2}
        color="#ffffff"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      {/* Fill light */}
      <spotLight
        position={[-5, 5, 3]}
        angle={0.7}
        penumbra={0.8}
        intensity={1.0}
        color="#dde6ff"
      />
      {/* Rim light */}
      <spotLight
        position={[0, 4, -6]}
        angle={0.6}
        penumbra={0.5}
        intensity={1.6}
        color="#ffe6c4"
      />
    </group>
  );
}
