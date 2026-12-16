import { describe, expect, it, vi } from "vitest";

describe("google missing env", () => {
  it("throws when google env is missing", async () => {
    const original = process.env.GOOGLE_CLIENT_ID;
    delete process.env.GOOGLE_CLIENT_ID;
    vi.resetModules();
    try {
      await expect(import("@/database/lib/google")).rejects.toThrow();
    } finally {
      if (original !== undefined) process.env.GOOGLE_CLIENT_ID = original;
    }
  });
});