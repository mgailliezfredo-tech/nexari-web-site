// In-memory rate limiter. Not suitable for multi-instance deployments;
// swap with Redis/Upstash for production scale.

export interface RateLimitOptions {
  windowMs?: number;
  maxRequests?: number;
}

export interface RateLimiter {
  check: (key: string) => boolean;
  cleanup: () => void;
  reset: () => void;
}

export function createRateLimiter(options: RateLimitOptions = {}): RateLimiter {
  const windowMs = options.windowMs ?? 60_000;
  const maxRequests = options.maxRequests ?? 5;
  const map = new Map<string, { count: number; resetAt: number }>();

  return {
    check(key: string): boolean {
      const now = Date.now();
      const entry = map.get(key);
      if (!entry || now > entry.resetAt) {
        map.set(key, { count: 1, resetAt: now + windowMs });
        return true;
      }
      if (entry.count >= maxRequests) return false;
      entry.count += 1;
      return true;
    },
    cleanup() {
      const now = Date.now();
      for (const [k, entry] of map.entries()) {
        if (now > entry.resetAt) map.delete(k);
      }
    },
    reset() {
      map.clear();
    },
  };
}

// Default shared limiter: 5 requests per minute per key.
export const contactRateLimiter = createRateLimiter({
  windowMs: 60_000,
  maxRequests: 5,
});
