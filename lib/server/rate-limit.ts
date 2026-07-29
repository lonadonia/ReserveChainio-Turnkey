type RateLimitEntry = {
  count: number;
  resetAt: number;
};

export type RateLimitResult = {
  allowed: boolean;
  limit: number;
  remaining: number;
  retryAfterSeconds: number;
  resetAt: number;
};

type RateLimitOptions = {
  limit: number;
  windowMs: number;
  now?: number;
};

const RATE_LIMIT_STORE_KEY = Symbol.for(
  "reservechain.preview.rate-limit-store",
);

type GlobalWithRateLimitStore = typeof globalThis & {
  [RATE_LIMIT_STORE_KEY]?: Map<string, RateLimitEntry>;
};

function store(): Map<string, RateLimitEntry> {
  const globalStore = globalThis as GlobalWithRateLimitStore;

  if (!globalStore[RATE_LIMIT_STORE_KEY]) {
    globalStore[RATE_LIMIT_STORE_KEY] = new Map();
  }

  return globalStore[RATE_LIMIT_STORE_KEY];
}

export function consumeRateLimit(
  key: string,
  { limit, windowMs, now = Date.now() }: RateLimitOptions,
): RateLimitResult {
  const entries = store();
  const current = entries.get(key);

  if (!current || current.resetAt <= now) {
    const resetAt = now + windowMs;
    entries.set(key, { count: 1, resetAt });

    return {
      allowed: true,
      limit,
      remaining: Math.max(0, limit - 1),
      retryAfterSeconds: Math.ceil(windowMs / 1_000),
      resetAt,
    };
  }

  current.count += 1;
  entries.set(key, current);

  return {
    allowed: current.count <= limit,
    limit,
    remaining: Math.max(0, limit - current.count),
    retryAfterSeconds: Math.max(
      1,
      Math.ceil((current.resetAt - now) / 1_000),
    ),
    resetAt: current.resetAt,
  };
}

export function clearRateLimitsForTest(): void {
  store().clear();
}
