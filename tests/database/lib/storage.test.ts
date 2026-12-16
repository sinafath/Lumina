import { describe, expect, it, vi } from "vitest";

describe("storage missing env", () => {
  it("throws when storage env is missing", async () => {
    const original = process.env.S3_ACCESS_KEY_ID;
    delete process.env.S3_ACCESS_KEY_ID;
    vi.resetModules();
    try {
      await expect(import("@/database/lib/storage")).rejects.toThrow();
    } finally {
      if (original !== undefined) process.env.S3_ACCESS_KEY_ID = original;
    }
  });
});