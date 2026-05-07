"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { useMemo } from "react";
import { Box3, Vector3 } from "three";
import {
  OrbitControls,
  ContactShadows,
  useGLTF,
  Environment,
  Lightformer,
} from "@react-three/drei";

function TargaModel() {
  const { scene } = useGLTF("/models/porsche-911-targa-4s/scene.gltf");
  const { scale, position } = useMemo(() => {
    const box = new Box3().setFromObject(scene);
    const size = box.getSize(new Vector3());
    const center = box.getCenter(new Vector3());
    const maxDim = Math.max(size.x, size.y, size.z) || 1;
    const target = 6;
    const s = target / maxDim;
    return {
      scale: s,
      position: [
        -center.x * s,
        -box.min.y * s,
        -center.z * s,
      ] as [number, number, number],
    };
  }, [scene]);
  return (
    <group scale={scale} position={position}>
      <primitive object={scene} />
    </group>
  );
}

useGLTF.preload("/models/porsche-911-targa-4s/scene.gltf");

export default function PorscheTargaViewer() {
  return (
    <div className="relative w-full h-[55vh] md:h-[70vh]">
      <Canvas
        shadows
        camera={{ position: [5.5, 2.4, 7], fov: 28 }}
        gl={{ antialias: true, preserveDrawingBuffer: false }}
        onCreated={({ gl }) => {
          gl.toneMappingExposure = 1.35;
        }}
      >
        <color attach="background" args={["#ffffff"]} />
        <ambientLight intensity={1.2} />
        <hemisphereLight args={["#ffffff", "#e8e8e8", 1.0]} />
        <directionalLight
          position={[5, 8, 5]}
          intensity={2.2}
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
        />
        <directionalLight position={[-6, 4, -4]} intensity={1.0} />
        <directionalLight position={[0, 4, -8]} intensity={0.8} />

        <Suspense fallback={null}>
          <Environment resolution={256} background={false}>
            <Lightformer
              form="rect"
              intensity={4}
              position={[0, 6, 2]}
              rotation={[-Math.PI / 2, 0, 0]}
              scale={[10, 6, 1]}
              color="#ffffff"
            />
            <Lightformer
              form="rect"
              intensity={2.5}
              position={[-5, 3, 2]}
              rotation={[0, Math.PI / 2, 0]}
              scale={[6, 4, 1]}
              color="#ffffff"
            />
            <Lightformer
              form="rect"
              intensity={2.5}
              position={[5, 3, 2]}
              rotation={[0, -Math.PI / 2, 0]}
              scale={[6, 4, 1]}
              color="#ffffff"
            />
            <Lightformer
              form="rect"
              intensity={1.5}
              position={[0, 3, -6]}
              rotation={[0, Math.PI, 0]}
              scale={[8, 4, 1]}
              color="#ffffff"
            />
          </Environment>
          <TargaModel />
        </Suspense>

        <ContactShadows
          position={[0, 0, 0]}
          opacity={0.6}
          scale={10}
          blur={2.2}
          far={5}
          resolution={512}
        />

        <OrbitControls
          enablePan={false}
          enableZoom
          autoRotate
          autoRotateSpeed={0.8}
          minPolarAngle={Math.PI / 6}
          maxPolarAngle={Math.PI / 2.05}
          minDistance={4}
          maxDistance={14}
          target={[0, 0, 0]}
        />
      </Canvas>
    </div>
  );
}
