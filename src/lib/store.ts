"use client";

import { useEffect } from "react";
import { create } from "zustand";

export type DeviceTier = "low" | "mid" | "high";

interface NexariState {
  scrollProgress: number;
  setScrollProgress: (n: number) => void;
  deviceTier: DeviceTier;
  setDeviceTier: (t: DeviceTier) => void;
}

export const useNexariStore = create<NexariState>((set) => ({
  scrollProgress: 0,
  setScrollProgress: (n: number) => set({ scrollProgress: n }),
  deviceTier: "high",
  setDeviceTier: (t: DeviceTier) => set({ deviceTier: t }),
}));

function detectGpuVendor(): string {
  if (typeof document === "undefined") return "";
  try {
    const canvas = document.createElement("canvas");
    const gl =
      (canvas.getContext("webgl") as WebGLRenderingContext | null) ??
      (canvas.getContext("experimental-webgl") as WebGLRenderingContext | null);
    if (!gl) return "";
    const dbg = gl.getExtension("WEBGL_debug_renderer_info");
    if (!dbg) return "";
    const renderer = gl.getParameter(
      dbg.UNMASKED_RENDERER_WEBGL
    ) as unknown as string;
    return typeof renderer === "string" ? renderer : "";
  } catch {
    return "";
  }
}

function computeTier(): DeviceTier {
  if (typeof window === "undefined") return "high";

  const reduced = window.matchMedia?.(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  if (reduced) return "low";

  const cores = navigator.hardwareConcurrency ?? 4;
  const gpu = detectGpuVendor().toLowerCase();

  const weakGpu =
    gpu.includes("swiftshader") ||
    gpu.includes("llvmpipe") ||
    gpu.includes("mali-4") ||
    gpu.includes("adreno 3") ||
    gpu.includes("powervr");

  if (cores <= 2 || weakGpu) return "low";
  if (cores <= 4) return "mid";
  return "high";
}

/**
 * Client-side hook: detects device capabilities on mount and writes tier
 * into the zustand store. Safe to call from any client component.
 */
export function useDeviceTier(): DeviceTier {
  const tier = useNexariStore((s) => s.deviceTier);
  const setDeviceTier = useNexariStore((s) => s.setDeviceTier);

  useEffect(() => {
    setDeviceTier(computeTier());
  }, [setDeviceTier]);

  return tier;
}
