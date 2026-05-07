import type { NextConfig } from "next";

/**
 * CSP strategy
 * ------------
 * The per-request nonce is generated in `src/middleware.ts` and exposed via
 * the `x-nonce` request header. Next's `headers()` API is static and cannot
 * read per-request values, so here we ship a *baseline* CSP that is safe
 * without a nonce. The stricter nonce-bound `script-src` is intended to be
 * stamped by the middleware on the response when we migrate to per-response
 * CSP injection (tracked for Phase 3).
 *
 * Compromises documented:
 *   - style-src 'unsafe-inline': required by Next 15 inline style injection
 *     and by r3f/drei runtime style attributes. Removing it breaks hydration.
 *   - script-src 'unsafe-inline' fallback: kept ONLY until middleware takes
 *     over response-time CSP stamping with the nonce. Remove then.
 *   - img-src allows data: and blob: for canvas/texture previews.
 *   - connect-src 'self': widen if analytics/CDN are added.
 */
const isDev = process.env.NODE_ENV !== "production";

// In dev, Next.js React Fast Refresh + webpack HMR rely on `eval()`, so we
// must allow 'unsafe-eval' AND widen connect-src for the HMR websocket.
// In prod, the CSP is strict — no eval, no inline (nonce strategy planned).
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' https://fonts.gstatic.com",
  `connect-src 'self' https://*.supabase.co${isDev ? " ws: http://localhost:* ws://localhost:*" : ""}`,
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
].join("; ");

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      { protocol: "http", hostname: "localhost" },
    ],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: csp },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
