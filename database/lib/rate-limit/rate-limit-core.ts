import {
  RateLimiterMemory,
  RateLimiterRedis,
  type RateLimiterAbstract,
  type RateLimiterRes,
} from "rate-limiter-flexible";
import { createClient, type RedisClientType } from "redis";

const KEY_PREFIX = "lumina:rate-limit";

export interface RateLimitResult {
  ok: boolean;
  retryAfter?: number;
}

let redisClient: RedisClientType | null = null;
let redisConnectPromise: Promise<RedisClientType> | null = null;

const limiters = new Map<string, RateLimiterAbstract>();
const fallbackLimiters = new Map<string, RateLimiterMemory>();

async function getRedisClient(): Promise<RedisClientType | null> {
  const url = process.env.REDIS_URL?.trim();
  if (!url) return null;

  if (!redisClient) {
    redisClient = createClient({
      url,
      socket: {
        reconnectStrategy: (retries) => Math.min(retries * 100, 3000),
      },
    });
    redisClient.on("error", (error) => {
      console.error("Redis rate limit client error", error);
    });
  }

  if (!redisClient.isOpen) {
    redisConnectPromise ??= redisClient
      .connect()
      .catch((error) => {
        console.error("Redis rate limit connection failed", error);
        throw error;
      })
      .finally(() => {
        redisConnectPromise = null;
      });
    await redisConnectPromise;
  }

  return redisClient;
}

async function getLimiter(
  limit: number,
  durationSeconds: number,
): Promise<RateLimiterAbstract> {
  const cacheKey = `${limit}:${durationSeconds}`;
  const existing = limiters.get(cacheKey);
  if (existing) return existing;

  let client: RedisClientType | null = null;
  try {
    client = await getRedisClient();
  } catch {
    client = null;
  }

  let fallback = fallbackLimiters.get(cacheKey);
  if (!fallback) {
    fallback = new RateLimiterMemory({
      keyPrefix: KEY_PREFIX,
      points: limit,
      duration: durationSeconds,
    });
    fallbackLimiters.set(cacheKey, fallback);
  }

  if (!client) return fallback;

  const limiter = new RateLimiterRedis({
    storeClient: client,
    keyPrefix: KEY_PREFIX,
    points: limit,
    duration: durationSeconds,
    useRedisPackage: true,
    insuranceLimiter: fallback,
  });
  limiters.set(cacheKey, limiter);
  return limiter;
}

export async function checkRateLimit(
  key: string,
  limit: number,
  windowMs: number,
): Promise<RateLimitResult> {
  if (process.env.NODE_ENV === "test" || process.env.VITEST) {
    return { ok: true };
  }

  const durationSeconds = Math.max(1, Math.ceil(windowMs / 1000));
  const limiter = await getLimiter(limit, durationSeconds);

  try {
    await limiter.consume(key);
    return { ok: true };
  } catch (rejected) {
    if (rejected instanceof Error) {
      console.error("Rate limit check failed", rejected);
      return { ok: true };
    }

    const result = rejected as RateLimiterRes;
    return {
      ok: false,
      retryAfter: Math.max(1, Math.ceil(result.msBeforeNext / 1000)),
    };
  }
}

export function getClientIpFromHeaders(
  headerList: Pick<Headers, "get">,
): string {
  const forwarded = headerList.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }

  const realIp = headerList.get("x-real-ip")?.trim();
  if (realIp) return realIp;

  return "unknown";
}

export async function resetRateLimit(key?: string): Promise<void> {
  if (!key) {
    limiters.clear();
    fallbackLimiters.clear();
  } else {
    await Promise.all(
      [...limiters.values(), ...fallbackLimiters.values()].map((limiter) =>
        limiter.delete(key),
      ),
    );
  }

  let client: RedisClientType | null = null;
  try {
    client = await getRedisClient();
  } catch {
    client = null;
  }
  if (!client) return;

  if (key) {
    await client.del(`${KEY_PREFIX}:${key}`);
    return;
  }

  for await (const redisKey of client.scanIterator({
    MATCH: `${KEY_PREFIX}:*`,
  })) {
    await client.del(redisKey);
  }
}
