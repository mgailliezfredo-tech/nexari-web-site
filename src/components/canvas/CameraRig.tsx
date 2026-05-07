"use client";

import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { CatmullRomCurve3, Vector3 } from "three";
import { useNexariStore } from "@/lib/store";

/**
 * Section keypoints for Nexari storytelling:
 *  0 Hero       [0, 1.5, 6]   -> origin
 *  1 Manifeste  [3, 0.8, 5]   -> origin
 *  2 Stats      [0, 3, 9]     -> origin
 *  3 Flotte     [4, 2, 5]     -> origin
 *  4 Expérience [2, 0.5, 3]   -> [0, 0.5, 0]  (close-up roue)
 *  5 Contact    [0, 4, 7]     -> origin
 */
const KEYPOINTS = [
  new Vector3(0, 1.5, 6),
  new Vector3(3, 0.8, 5),
  new Vector3(0, 3, 9),
  new Vector3(4, 2, 5),
  new Vector3(2, 0.5, 3),
  new Vector3(0, 4, 7),
];

const CURVE = new CatmullRomCurve3(KEYPOINTS, false, "catmullrom", 0.5);

const ORIGIN = new Vector3(0, 0, 0);
const WHEEL_TARGET = new Vector3(0, 0.5, 0);

const tmpPos = new Vector3();
const tmpLook = new Vector3();

export function CameraRig() {
  const invalidate = useThree((s) => s.invalidate);
  const lastProgress = useRef<number>(-1);

  useFrame(({ camera }) => {
    const progress = useNexariStore.getState().scrollProgress;
    if (progress === lastProgress.current) return;
    lastProgress.current = progress;

    const raw = Math.max(0, Math.min(1, progress));
    // power2.inOut smoothstep easing for cinematic transitions between keypoints
    const p = raw * raw * (3 - 2 * raw);
    CURVE.getPointAt(p, tmpPos);
    camera.position.copy(tmpPos);

    // Determine lookAt: section 4 ~ p in [0.7, 0.9] -> wheel target
    // Sections are 6 (indices 0..5), section i covers [i/5, (i+1)/5]
    // Section 4 covers [0.8, 1.0) approximately -> use [0.75, 0.95] window blend
    if (p >= 0.75 && p <= 0.95) {
      tmpLook.copy(WHEEL_TARGET);
    } else {
      tmpLook.copy(ORIGIN);
    }
    camera.lookAt(tmpLook);
    invalidate();
  });

  return null;
}
