import type { RedisClientType } from "redis";
import { getRedisClient } from "./redis-client.ts";

const ENTRY_PREFIX = "lumina:next-cache:entry:";
const TAGS_KEY = "lumina:next-cache:tags";

interface CacheEntry {
  value: ReadableStream<Uint8Array>;
  tags: string[];
  stale: number;
  timestamp: number;
  expire: number;
  revalidate: number;
}

interface StoredCacheEntry {
  value: string;
  tags: string[];
  stale: number | null;
  timestamp: number;
  expire: number | null;
  revalidate: number;
}

const pendingSets = new Map<string, Promise<void>>();

async function getClientOrNull(): Promise<RedisClientType | null> {
  try {
    return await getRedisClient();
  } catch (error) {
    console.error("Next cache Redis connection failed", error);
    return null;
  }
}

function deserializeEntry(data: StoredCacheEntry): CacheEntry {
  const bytes = Buffer.from(data.value, "base64");

  return {
    value: new ReadableStream<Uint8Array>({
      start(controller) {
        controller.enqueue(new Uint8Array(bytes));
        controller.close();
      },
    }),
    tags: data.tags,
    stale: data.stale ?? Infinity,
    timestamp: data.timestamp,
    expire: data.expire ?? Infinity,
    revalidate: data.revalidate,
  };
}

async function areTagsExpired(
  client: RedisClientType,
  tags: string[],
  timestamp: number,
): Promise<boolean> {
  const uniqueTags = [...new Set(tags)];
  if (uniqueTags.length === 0) return false;

  const timestamps = await client.hmGet(TAGS_KEY, uniqueTags);
  return timestamps.some(
    (value) => value !== null && Number(value) >= timestamp,
  );
}

const cacheHandler = {
  async get(
    cacheKey: string,
    softTags: string[],
  ): Promise<CacheEntry | undefined> {
    const pending = pendingSets.get(cacheKey);
    if (pending) await pending;

    const client = await getClientOrNull();
    if (!client) return undefined;

    try {
      const stored = await client.get(`${ENTRY_PREFIX}${cacheKey}`);
      if (!stored) return undefined;

      const data = JSON.parse(stored) as StoredCacheEntry;
      const entry = deserializeEntry(data);

      if (
        Number.isFinite(entry.expire) &&
        entry.expire > 0 &&
        Date.now() > entry.timestamp + entry.expire * 1000
      ) {
        return undefined;
      }

      if (
        await areTagsExpired(
          client,
          [...entry.tags, ...softTags],
          entry.timestamp,
        )
      ) {
        return undefined;
      }

      return entry;
    } catch (error) {
      console.error("Next cache get failed", error);
      return undefined;
    }
  },

  async set(cacheKey: string, pendingEntry: Promise<CacheEntry>): Promise<void> {
    let resolvePending: () => void = () => {};
    const pendingPromise = new Promise<void>((resolve) => {
      resolvePending = resolve;
    });
    pendingSets.set(cacheKey, pendingPromise);

    try {
      const entry = await pendingEntry;
      if (entry.expire < 0) return;
      if (entry.expire === 0 && !process.env.__NEXT_DEV_SERVER) return;

      const client = await getClientOrNull();
      if (!client) return;

      const reader = entry.value.getReader();
      const chunks: Buffer[] = [];

      try {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          chunks.push(Buffer.from(value));
        }
      } finally {
        reader.releaseLock();
      }

      const payload = JSON.stringify({
        value: Buffer.concat(chunks).toString("base64"),
        tags: entry.tags,
        stale: Number.isFinite(entry.stale) ? entry.stale : null,
        timestamp: entry.timestamp,
        expire: Number.isFinite(entry.expire) ? entry.expire : null,
        revalidate: entry.revalidate,
      } satisfies StoredCacheEntry);

      const entryKey = `${ENTRY_PREFIX}${cacheKey}`;
      if (Number.isFinite(entry.expire) && entry.expire > 0) {
        await client.set(entryKey, payload, {
          EX: Math.ceil(entry.expire),
        });
      } else {
        await client.set(entryKey, payload);
      }
    } catch (error) {
      console.error("Next cache set failed", error);
    } finally {
      resolvePending();
      pendingSets.delete(cacheKey);
    }
  },

  async refreshTags(): Promise<void> {
  },

  async getExpiration(tags: string[]): Promise<number> {
    const uniqueTags = [...new Set(tags)];
    if (uniqueTags.length === 0) return 0;

    const client = await getClientOrNull();
    if (!client) return 0;

    try {
      const timestamps = await client.hmGet(TAGS_KEY, uniqueTags);
      return Math.max(
        0,
        ...timestamps.map((value) => (value === null ? 0 : Number(value))),
      );
    } catch (error) {
      console.error("Next cache getExpiration failed", error);
      return 0;
    }
  },

  async updateTags(tags: string[]): Promise<void> {
    const uniqueTags = [...new Set(tags)];
    if (uniqueTags.length === 0) return;

    const client = await getClientOrNull();
    if (!client) return;

    try {
      const now = String(Date.now());
      const multi = client.multi();
      for (const tag of uniqueTags) {
        multi.hSet(TAGS_KEY, tag, now);
      }
      await multi.exec();
    } catch (error) {
      console.error("Next cache updateTags failed", error);
    }
  },
};

export default cacheHandler;
