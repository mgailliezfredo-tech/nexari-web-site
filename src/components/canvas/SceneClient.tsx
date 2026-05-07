"use client";

import dynamic from "next/dynamic";

// Lazy-load the Canvas bundle, disable SSR (WebGL is client-only).
const Scene = dynamic(() => import("./Scene"), {
  ssr: false,
  loading: () => null,
});

export default function SceneClient() {
  return <Scene />;
}
