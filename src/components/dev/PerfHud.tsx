'use client';

import { Perf } from 'r3f-perf';

/**
 * PerfHud — Drei/r3f-perf HUD, dev-only.
 *
 * MUST be rendered INSIDE a <Canvas> (it relies on the R3F context).
 * Renders nothing in production builds.
 *
 * Mount example (inside Scene.tsx):
 *
 *   <Canvas ...>
 *     <PerfHud />
 *     ... rest of scene ...
 *   </Canvas>
 */
export default function PerfHud() {
  if (process.env.NODE_ENV !== 'development') return null;
  return <Perf position="top-left" minimal={false} />;
}
