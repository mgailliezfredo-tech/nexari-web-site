"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { Group, Mesh, Material } from "three";
import { useNexariStore } from "@/lib/store";
import { AstonMartin } from "./vehicles/AstonMartin";
import { Ferrari } from "./vehicles/Ferrari";
import { Porsche } from "./vehicles/Porsche";
import { Lamborghini } from "./vehicles/Lamborghini";

/**
 * Vehicle showroom controller.
 * Reads scrollProgress; selects active brand by section window:
 *  [0.0, 0.2) Aston
 *  [0.2, 0.4) Ferrari
 *  [0.4, 0.6) Porsche
 *  [0.6, 0.8) Lamborghini
 *  [0.8, 1.0] Aston (encore)
 *
 * Crossfade via material.opacity. All four vehicles loaded; only one visible.
 * Slow rotate + float preserved.
 */

type Brand = 0 | 1 | 2 | 3;

function brandFromProgress(p: number): Brand {
  if (p < 0.2) return 0;
  if (p < 0.4) return 1;
  if (p < 0.6) return 2;
  if (p < 0.8) return 3;
  return 0;
}

function setGroupOpacity(group: Group | null, opacity: number) {
  if (!group) return;
  const visible = opacity > 0.001;
  if (group.visible !== visible) group.visible = visible;
  group.traverse((obj) => {
    const m = obj as Mesh;
    if (!m.isMesh) return;
    const mat = m.material as Material | Material[];
    if (Array.isArray(mat)) {
      for (let i = 0; i < mat.length; i++) {
        mat[i].opacity = opacity;
      }
    } else if (mat) {
      mat.opacity = opacity;
    }
  });
}

export function Vehicle() {
  const groupRef = useRef<Group>(null);
  const astonRef = useRef<Group>(null);
  const ferrariRef = useRef<Group>(null);
  const porscheRef = useRef<Group>(null);
  const lamboRef = useRef<Group>(null);
  const lastBrand = useRef<Brand>(-1 as unknown as Brand);

  useFrame((state) => {
    const g = groupRef.current;
    if (!g) return;
    const t = state.clock.elapsedTime;
    g.position.y = 0.35 + Math.sin(t * 0.8) * 0.05;
    g.rotation.y = t * 0.15;

    const p = useNexariStore.getState().scrollProgress;
    const brand = brandFromProgress(p);
    if (brand !== lastBrand.current) {
      lastBrand.current = brand;
      setGroupOpacity(astonRef.current, brand === 0 ? 1 : 0);
      setGroupOpacity(ferrariRef.current, brand === 1 ? 1 : 0);
      setGroupOpacity(porscheRef.current, brand === 2 ? 1 : 0);
      setGroupOpacity(lamboRef.current, brand === 3 ? 1 : 0);
    }
  });

  return (
    <group ref={groupRef} position={[0, 0.35, 0]}>
      <group ref={astonRef}>
        <AstonMartin />
      </group>
      <group ref={ferrariRef} visible={false}>
        <Ferrari />
      </group>
      <group ref={porscheRef} visible={false}>
        <Porsche />
      </group>
      <group ref={lamboRef} visible={false}>
        <Lamborghini />
      </group>
    </group>
  );
}
