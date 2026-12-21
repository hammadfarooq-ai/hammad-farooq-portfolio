/**
 * Small in-memory sliding-window limiter. The site runs as one Node.js process, so no
 * external store is needed; counts reset when the app restarts.
 */
export function createRateLimiter({ windowMs, perKey, total }: { windowMs: number; perKey: number; total: number }) {
  const hits: { key: string; at: number }[] = [];

  return {
    /** Reserves a slot. Returns a release function, or null when the limit is reached. */
    take(key: string, now = Date.now()): (() => void) | null {
      while (hits.length && hits[0].at <= now - windowMs) hits.shift();
      if (hits.length >= total || hits.filter((h) => h.key === key).length >= perKey) return null;
      const hit = { key, at: now };
      hits.push(hit);
      return () => {
        const i = hits.indexOf(hit);
        if (i !== -1) hits.splice(i, 1);
      };
    },
  };
}
