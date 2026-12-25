import {
  RateLimiterMemory,
  RateLimiterRedis,
  type RateLimiterAbstract,
  type RateLimiterRes,
} from "rate-limiter-flexible";
import type { RedisClientType } from "redis";
import { getRedisClient, isRedisEnabled } from "../redis/redis-client";
import { Dictionary, getDictionary, Locale } from "@/ui/lib/i18n/dictionary";
import { code } from "@/ui/components/Form/FormAction";

const KEY_PREFIX = "lumina:rate-limit";

interface RateLimitResult {
  ok: boolean;
  retryAfter?: number;
  code?:code
}

const limiters = new Map<string, RateLimiterAbstract>();
const fallbackLimiters = new Map<string, RateLimiterMemory>();

async function getLimiter(
  limit: number,
  durationSeconds: number,
): Promise<RateLimiterAbstract> {
  const cacheKey = `${limit}:${durationSeconds}:${isRedisEnabled() ? "redis" : "memory"}`;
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

async function checkRateLimit(
  key: string,
  limit: number,
  windowMs: number,
): Promise<RateLimitResult> {
  const durationSeconds = Math.max(1, Math.ceil(windowMs / 1000));
  const limiter = await getLimiter(limit, durationSeconds);

  try {
    await limiter.consume(key);
    return { ok: true };
  } catch (rejected) {
    if (rejected instanceof Error) {
      console.error("Rate limit check failed", rejected);
      return { ok: false };
    }

    const result = rejected as RateLimiterRes;
    return {
      code:"RATE_LIMITED",
      ok: false,
      retryAfter: Math.max(1, Math.ceil(result.msBeforeNext / 1000)),
    };
  }
}

function getClientIpFromHeaders(
  headerList: Pick<Headers, "get">,
): string {
  const realIp = headerList.get("x-real-ip")?.trim();
  if (realIp) return realIp;

  return "unknown";
}

async function resetRateLimit(key?: string): Promise<void> {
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

export type {
  RateLimitResult
}

export {
  resetRateLimit,
  getClientIpFromHeaders,
  checkRateLimit
}