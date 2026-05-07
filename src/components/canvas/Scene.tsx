"use client";

import { Canvas } from "@react-three/fiber";
import { Preload } from "@react-three/drei";
import { EffectComposer, Vignette } from "@react-three/postprocessing";
import { Suspense } from "react";
import * as THREE from "three";
import { Vehicle } from "./Vehicle";
import { Studio } from "./Studio";
import { CameraRig } from "./CameraRig";
import PerfHud from "@/components/dev/PerfHud";
import { useDeviceTier } from "@/lib/store";

/**
 * Global persistent Canvas — Phase 3 showroom build.
 * - DPR clamped [1, 1.75]
 * - frameloop="demand"
 * - Low-tier: no reflector, no post-FX, no shadows
 */
export default function Scene() {
  const tier = useDeviceTier();
  const lowTier = tier === "low";
  const isDev = process.env.NODE_ENV === "development";

  return (
    <div className="r3f-canvas-root">
      <Canvas
        dpr={[1, 1.75]}
        frameloop="demand"
        gl={{
          antialias: true,
          powerPreference: "high-performance",
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.1,
        }}
        camera={{ position: [0, 1.5, 6], fov: 35 }}
        shadows={!lowTier}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={lowTier ? 0.6 : 0.35} />
          <Studio reflective={!lowTier} />
          <Vehicle />
          <CameraRig />
          {!lowTier && (
            <EffectComposer multisampling={0}>
              <Vignette eskil={false} offset={0.2} darkness={0.3} />
            </EffectComposer>
          )}
          {isDev && <PerfHud />}
          <Preload all />
        </Suspense>
      </Canvas>
    </div>
  );
}
