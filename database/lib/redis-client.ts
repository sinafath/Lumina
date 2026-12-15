import { createClient, type RedisClientType } from "redis";

let redisClient: RedisClientType | null = null;
let redisConnectPromise: Promise<RedisClientType> | null = null;

export async function getRedisClient(): Promise<RedisClientType | null> {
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
  }

  if (!redisClient.isOpen) {
    redisConnectPromise ??= redisClient.connect().finally(() => {
      redisConnectPromise = null;
    });
    await redisConnectPromise;
  }

  return redisClient;
}
