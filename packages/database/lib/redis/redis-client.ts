import { createClient, type RedisClientType } from "redis";

let redisClient: RedisClientType | null = null;
let redisConnectPromise: Promise<RedisClientType> | null = null;

export function isRedisEnabled(): boolean {
  const flag = (process.env.REDIS_ENABLED ?? process.env.REDIS ?? process.env.USE_REDIS ?? "").trim().toLowerCase();
  if (flag === "true" || flag === "1" || flag === "yes") return true;
  // Allow enabling via CLI arg, e.g. `pnpm dev redis=true` or `pnpm dev --redis`.
  if (process.argv.some((arg) => arg === "redis=true" || arg === "--redis")) return true;
  return false;
}

export async function getRedisClient(): Promise<RedisClientType | null> {
  if (!isRedisEnabled()) return null;
  const url = process.env.REDIS_URL?.trim();
  if (!url) return null;

  if (!redisClient) {
    redisClient = createClient({
      url,
      socket: {
        connectTimeout: 5000,
        reconnectStrategy: (retries) =>
          retries > 3
            ? new Error("Redis connection failed")
            : Math.min(retries * 200, 1000),
      },
    });
    redisClient.on("error", (error) => {
      console.error("Redis client error", error);
    });
    redisClient.on("end", () => {
      redisClient = null;
      redisConnectPromise = null;
    });
  }

  if (!redisClient.isOpen) {
    const client = redisClient;
    redisConnectPromise ??= client.connect().finally(() => {
      redisConnectPromise = null;
    });
    try {
      await redisConnectPromise;
    } catch (error) {
      if (redisClient === client) {
        redisClient = null;
      }
      try {
        client.destroy();
      } catch {
        // Client was already torn down.
      }
      throw error;
    }
  }

  return redisClient;
}
