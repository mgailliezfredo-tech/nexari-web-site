# Performance Budget — Nexari 3D Web

Target: 60 FPS minimum, 120 FPS on capable displays. Enforced by Reviewer team, checked on every PR via Lighthouse CI and manual `<Perf />` sampling.

## Budget table (from approved plan §5)

| Metric                  | Budget        | Tool / source                      |
|-------------------------|---------------|------------------------------------|
| Draw calls (per frame)  | < 100         | Drei `<Perf />` / Spector.js       |
| Triangles (per frame)   | < 300,000     | Drei `<Perf />`                    |
| JS heap                 | < 150 MB      | Chrome DevTools Memory             |
| JS bundle (initial, gz) | < 200 KB      | `next build` output / Lighthouse   |
| LCP                     | < 2.0 s       | Lighthouse / Web Vitals            |
| INP                     | < 200 ms      | Lighthouse / Web Vitals            |
| CLS                     | < 0.1         | Lighthouse                         |
| TTFB                    | < 600 ms      | Lighthouse                         |
| GPU frame time          | < 8 ms (120)  | Drei `<Perf />`                    |

Any PR that regresses a budget by >5% must be justified in the PR description and signed off by the Reviewer team.

## 15 anti-lag techniques (mandatory)

1. **Instanced meshes** (`<Instances>` / `InstancedMesh`) for any repeated geometry (>8 copies).
2. **Frustum culling** kept enabled; verify no `frustumCulled = false` leaks.
3. **LOD** (`THREE.LOD` or Drei `<Detailed>`) for all hero models with >20k tris.
4. **Draco + Meshopt compression** for every GLTF (`gltf-transform optimize`).
5. **KTX2 / Basis textures** for all color/normal/roughness maps; no raw PNG/JPG > 512 px in scene.
6. **Texture atlasing** to cut material count and draw calls.
7. **Baked lighting** (lightmaps, AO) instead of real-time shadows wherever possible.
8. **Shadow map discipline**: max 1 shadow-casting light, `shadow.mapSize` ≤ 1024, tight `shadow.camera` frustum.
9. **On-demand rendering** via R3F `frameloop="demand"` when the scene is idle; invalidate on interaction.
10. **Suspense + lazy loading** of 3D scenes behind `next/dynamic({ ssr: false })` and `<Suspense>`.
11. **DPR clamping**: `gl={{ dpr: [1, 1.75] }}`, never uncapped `window.devicePixelRatio`.
12. **Postprocessing budget**: max 2 effects (e.g. Bloom + SMAA); disable on mobile / `prefers-reduced-motion`.
13. **Geometry/material reuse**: share `BufferGeometry` and `Material` instances across meshes.
14. **Dispose discipline**: `geometry.dispose()`, `material.dispose()`, `texture.dispose()` on unmount; track with `renderer.info`.
15. **Web Workers / OffscreenCanvas** for heavy parsing (Draco, KTX2) and physics; keep main thread < 16 ms.

Bonus guardrails:
- Respect `prefers-reduced-motion`: fall back to a static poster frame.
- Mobile tier detection: drop DPR to 1, disable postprocessing, halve shadow map.
- No `useFrame` allocations — hoist vectors, quaternions, matrices.

## How to measure

### In-app: Drei `<Perf />`

```tsx
import { Perf } from 'r3f-perf';

<Canvas>
  {process.env.NODE_ENV !== 'production' && <Perf position="top-left" />}
  {/* scene */}
</Canvas>
```

Watch: **FPS**, **GPU ms**, **calls**, **triangles**, **memory (geometries/textures)**. Sample on the slowest target device, not your laptop.

### Chrome DevTools — Performance tab

1. Open DevTools → Performance → enable "Screenshots" and "Memory".
2. CPU throttle: 4x slowdown. Network: Fast 3G for first load, no throttle for runtime.
3. Record 10 s of interaction (scroll, camera move, hover).
4. Inspect the **Frames** track — every frame should stay ≤ 16.6 ms (60 FPS) or ≤ 8.3 ms (120 FPS).
5. Check the **Main** thread for long tasks > 50 ms — investigate and break up.
6. Memory tab → take heap snapshots before/after navigation to catch leaks. Heap must stay < 150 MB.

### Bundle size

```
pnpm build
```

Check the route-level JS column. Initial route JS (gz) must stay < 200 KB. Use `@next/bundle-analyzer` for deep dives.

### CI

`lighthouserc.json` enforces perf ≥ 0.9, a11y ≥ 0.95, best-practices ≥ 0.95, SEO ≥ 0.9 on every PR. Failing the assertion blocks merge. It also enforces a **250 KB** script resource budget and warns when LCP > 2500 ms.

## Phase 2 status (2026-04-08)

Reviewer cannot measure runtime metrics from this agent environment (no browser, no GPU). The `<PerfHud />` component has been added at `src/components/dev/PerfHud.tsx` and MUST be mounted inside the R3F `<Canvas>` in `Scene.tsx` (Frontend task).

Baseline to record on first local dev run and paste here:

- [ ] **FPS** (idle / interacting): TODO / TODO
- [ ] **GPU ms** (p50 / p95): TODO / TODO
- [ ] **CPU ms** (p50 / p95): TODO / TODO
- [ ] **Draw calls** per frame: TODO (budget < 100)
- [ ] **Triangles** per frame: TODO (budget < 300k)
- [ ] **Geometries / Textures** count: TODO / TODO
- [ ] **JS heap** after 60 s idle: TODO MB (budget < 150 MB)
- [ ] **Initial JS bundle (gz)** from `pnpm build`: TODO KB (budget < 200 KB; Lighthouse hard cap 250 KB uncompressed)
- [ ] **LCP / INP / CLS / TTFB** from first Lighthouse CI run: TODO / TODO / TODO / TODO

Target devices for measurement: MacBook M-series (120 Hz) AND a mid-range Android (Pixel 6a or equivalent, throttled). Record both tiers.

Open perf risks tracked in Phase 2:
1. r3f-perf itself is a dev dependency only — verify it is tree-shaken out of the production bundle.
2. Drei is notoriously heavy — audit actual imports in Scene.tsx to ensure only used helpers land in the client bundle.
3. Postprocessing stack (if any) must be gated behind `prefers-reduced-motion` and mobile tier detection.

## Phase 4 final state (2026-04-08)

Reviewer cannot run a browser/GPU from this agent environment. The following must be measured manually by the user against `http://localhost:3000` before tagging Phase 4 release.

Build status: `pnpm build` compiles successfully (48s) but currently fails at page-data collection with `PageNotFoundError: /_document` — must be fixed before bundle-size numbers are trustworthy. Audit `pnpm audit --prod`: clean.

Manual measurements still TODO:

- [ ] **Initial JS (gz) per route** — read from `pnpm build` output once build succeeds end-to-end.
- [ ] **Lighthouse mobile + desktop** — perf / a11y / best-practices / SEO scores; LCP, INP, CLS, TTFB.
- [ ] **R3F `<PerfHud />` sample** — FPS, GPU ms, draw calls, triangles, geometries / textures, on idle and during interaction. Capture both MacBook M-series (120 Hz) and a throttled mid-range Android.
- [ ] **JS heap** after 60 s idle on `/` (budget < 150 MB).
- [ ] **PWA install** — verify manifest + SVG icons render correctly in Chrome's "Install app" flow.

## Phase 3 a11y checklist

Reviewer-owned. Every box must be ticked before Phase 3 sign-off. WCAG 2.1 AA target.

- [ ] **Skip link** — `<SkipLink />` (`src/components/a11y/SkipLink.tsx`) mounted as the first child of `<body>` in `layout.tsx`, pointing to `#main`. Visible on `:focus` only.
- [ ] **Focus visible** — no global `outline: none`. All interactive elements expose a visible focus ring (Tailwind `focus-visible:ring-2 focus-visible:ring-offset-2`). Verified with keyboard tab traversal.
- [ ] **Alt texts** — every `<Image>` / `<img>` has a meaningful `alt`; decorative imagery uses `alt=""` + `aria-hidden="true"`. 3D canvas exposes an `aria-label` and a textual fallback in `<noscript>`.
- [ ] **Lang attribute** — `<html lang="fr">` set in `layout.tsx`. Any English-only block uses inline `lang="en"`.
- [ ] **Semantic HTML** — `<header>`, `<nav>`, `<main id="main">`, `<section>`, `<footer>` used; one `<h1>` per page; heading hierarchy is contiguous (no `h2 → h4` jumps).
- [ ] **Color contrast WCAG AA** — body text ≥ 4.5:1, large text ≥ 3:1, UI components / focus indicator ≥ 3:1. Graphite `#1A1A1A` on white = 17.4:1 OK. Verify accent / muted variants with the design tokens.
- [ ] **Keyboard navigation** — full site reachable and operable via Tab / Shift+Tab / Enter / Space / Esc. No focus traps outside modals. Modals trap + restore focus on close.
- [ ] **prefers-reduced-motion** — R3F scene falls back to a static poster, framer-motion / CSS transitions reduced or disabled, autoplay videos paused. Verified via `@media (prefers-reduced-motion: reduce)`.
- [ ] **Forms** — every `<input>` / `<textarea>` / `<select>` has a programmatic `<label>`; errors use `aria-invalid` + `aria-describedby`; live regions (`role="status"` / `aria-live="polite"`) for submission feedback.
- [ ] **ARIA hygiene** — no redundant ARIA on native elements; landmarks unique; `aria-current="page"` on active nav link.
