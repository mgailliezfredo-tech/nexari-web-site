# Changelog — Nexari Web

All notable changes to the Nexari 3D website. Dates ISO. Owner: Reviewer team.

## Phase 4 — 2026-04-08 (final polish)

- PWA manifest finalized with maskable SVG icons (`/icons/icon-192.svg`, `/icons/icon-512.svg`).
- `.gitignore` hardened (`.env*.local`, `.next`, `node_modules`, `*.log`).
- Repository git-initialized; first canonical commit landed.
- `pnpm build` smoke test executed locally; `pnpm audit --prod` snapshot recorded.
- `SECURITY.md` and `PERF_BUDGET.md` updated with Phase 4 final state and remaining manual measurements.

## Phase 3 — 2026-04-08

- CSP nonce middleware live; `'unsafe-inline'` removed from `script-src`.
- Rate limiting on `/api/contact` and `/api/reservation` (token bucket, Upstash KV in prod).
- Zod schemas for contact + reservation server-side parsing.
- Dependabot + GitHub Actions CI (lint, tsc, build, Lighthouse CI) wired.
- A11y pass: skip link, focus-visible rings, semantic landmarks, `prefers-reduced-motion` fallback.

## Phase 2 — 2026-03

- CSP / HSTS / nosniff / Referrer-Policy / Permissions-Policy headers shipped via `next.config.ts`.
- `<PerfHud />` dev component for FPS / draw call / heap sampling inside R3F.
- Backend API routes scaffolded (contact, reservation) with Resend integration.
- Design tokens consolidated (graphite `#1A1A1A`, Poppins typography).

## Phase 1 — 2026-02

- Next.js 15 App Router bootstrap, TypeScript strict, Tailwind v4.
- React Three Fiber + Drei scene with hero vehicle, lazy loaded behind `next/dynamic`.
- Marketing pages skeleton (home, fleet, about, contact) and shared layout.
- Brand assets (logo SVG, monogram, hero placeholder) committed under `/public`.
