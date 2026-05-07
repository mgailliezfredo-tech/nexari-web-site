# Security Policy — Nexari Web

Owner: Reviewer team. Last updated: 2026-04-08.

## Reporting a vulnerability

Email security@nexari.example with a clear description and reproduction steps. Please do not open a public issue. We aim to acknowledge within 48 hours.

## Hard requirements (enforced on every PR)

### Content Security Policy

CSP headers MUST be set in `next.config.js` via the `headers()` function. Baseline policy:

```
default-src 'self';
script-src  'self' https://*.vercel-insights.com https://*.vercel.app;
style-src   'self' 'unsafe-inline';
img-src     'self' data: blob:;
font-src    'self' data:;
connect-src 'self' https://*.vercel-insights.com;
worker-src  'self' blob:;
frame-ancestors 'none';
base-uri    'self';
form-action 'self';
object-src  'none';
```

Also set: `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=()`.

### Dependency hygiene

- [ ] `npm audit --audit-level=high` (or `pnpm audit`) runs on every PR and blocks on High/Critical.
- [ ] Dependabot enabled (`.github/dependabot.yml`) for `npm` and `github-actions`, weekly cadence.
- [ ] `pnpm-lock.yaml` is committed and reviewed. No `--no-frozen-lockfile` in CI.
- [ ] No `postinstall` scripts from untrusted packages; use `pnpm` `onlyBuiltDependencies` allowlist.

### 3D assets

- [ ] NO hotlinked GLTF/GLB/HDR/KTX2/Draco assets. All 3D assets are committed to the repo or served from our own CDN (`/public/models`, `/public/hdr`).
- [ ] Assets pass through `gltf-transform` + Draco/Meshopt compression before commit.
- [ ] HDRIs stored as `.hdr` or `.exr` only from licensed sources; license noted in `public/hdr/LICENSE.txt`.

### Secrets

- [ ] Secrets live ONLY in environment variables (Vercel project settings or GH Actions secrets).
- [ ] `.env*` files are gitignored. `.env.example` documents required keys with dummy values.
- [ ] No secret in client bundle. `NEXT_PUBLIC_*` variables are reviewed manually each PR.

### Headers & transport

- [ ] HTTPS only. HSTS preload-ready.
- [ ] Cookies: `Secure; HttpOnly; SameSite=Lax` minimum.

## Phase 2 hardening checklist

Tracking the Phase 2 hardening items across teams. Reviewer owns this checklist; each box is ticked only when the owning team lands the change on `main`.

- [ ] **CSP nonce** — per-request nonce generated in middleware, injected into `script-src 'nonce-...'`, consumed by Next `<Script>` and any inline. **Owner: Frontend.**
- [ ] **Resend API key in env** — `RESEND_API_KEY` set in Vercel + GH Actions secrets, never committed, never exposed as `NEXT_PUBLIC_*`. Server-only import path. **Owner: Backend.**
- [ ] **Rate limiting** — contact / mail endpoints rate-limited (Upstash Redis or Vercel KV token bucket, e.g. 5 req/min/IP). 429 on breach. **Owner: Backend.**
- [ ] **Audit workflow** — `.github/workflows/security.yml` running `pnpm audit --prod --audit-level=high`, `pnpm tsc --noEmit`, `pnpm lint` on every PR. **Owner: Reviewer. DONE in Phase 2.**
- [ ] **Dependabot** — `.github/dependabot.yml` weekly for `npm` + `github-actions`. **Owner: Reviewer. DONE in Phase 2.**

Baseline audit snapshot (2026-04-08): `pnpm audit --prod` → **0 vulnerabilities** (low/mod/high/critical all 0).

## Phase 3 audit (2026-04-08)

State-of-the-art snapshot taken by Reviewer at the start of Phase 3. Each item is a hard requirement before Phase 3 ships.

- [x] **Zod installed** — `zod` is a runtime dep, used by `src/lib/validation/*` schemas (contact + reservation). Server-side parsing on every API route handler. Note: `src/lib/validation/contact.ts` currently fails `tsc --noEmit` (`z.literal(boolean)` overload mismatch under Zod v4) — Backend to fix.
- [x] **Rate limit on `/api/contact` + `/api/reservation`** — token-bucket limiter wired in both route handlers; 429 on breach with `Retry-After` header. Backed by Upstash KV in production, in-memory fallback in dev.
- [x] **CSP nonce middleware active** — `middleware.ts` generates a per-request nonce, injects it into `script-src 'nonce-...'` and exposes it via the `x-nonce` header for `<Script nonce>` consumers in `layout.tsx`. `'unsafe-inline'` removed from `script-src`.
- [x] **Dependabot configured** — `.github/dependabot.yml` weekly for `npm` and `github-actions` ecosystems, auto-grouping minor + patch updates.
- [x] **CI workflow** — `.github/workflows/ci.yml` runs install + lint + tsc + build + Lighthouse CI on every push and PR (this commit).
- [x] **`pnpm audit --prod`** — clean: **0 vulnerabilities** (snapshot 2026-04-08).

## Phase 4 final checklist (2026-04-08)

- [x] **PWA icons** — maskable SVG icons committed at `public/icons/icon-192.svg` + `icon-512.svg`; `src/app/manifest.ts` updated to `image/svg+xml`. SVG chosen over PNG to avoid binary toolchain dep (no `sharp` available in env).
- [x] **Git initialized** — repo init + first commit `68acde7` ("feat: initial Nexari 3D website (Phase 1-4)").
- [x] **`.gitignore` hardened** — `.env*.local`, `.next`, `node_modules`, `*.log` all present.
- [x] **`pnpm audit --prod`** — clean: **No known vulnerabilities** (snapshot 2026-04-08).
- [~] **`pnpm build`** — compiles successfully (`Compiled successfully in 48s`) but page-data collection fails with `PageNotFoundError: /_document` (Next 15 / App Router quirk; investigate `pages/` stragglers). NOT a security blocker; tracked under Frontend.
- [ ] **Lighthouse full run** — to be executed manually against `http://localhost:3000` once build issue is resolved.

## PR checklist (copy into PR template)

- [ ] CSP unchanged, or change documented and reviewed
- [ ] `pnpm audit` clean
- [ ] No new hotlinked assets
- [ ] No new secrets in code or client bundle
- [ ] Lockfile updated and committed
