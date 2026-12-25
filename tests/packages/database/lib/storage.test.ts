
import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("@aws-sdk/client-s3", () => ({
  S3Client: vi.fn(function (this: object) {}),
}));

import { S3Client } from "@aws-sdk/client-s3";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.resetModules();
  vi.clearAllMocks();
});

describe("storage configuration", () => {
  const setValidEnvironment = () => {
    vi.stubEnv("S3_REGION", "us-east-1");
    vi.stubEnv("S3_ACCESS_KEY_ID", "test-access-key");
    vi.stubEnv("S3_SECRET_ACCESS_KEY", "test-secret-key");
    vi.stubEnv("S3_ENDPOINT", "");
  };

  it("initializes S3Client with the expected configuration", async () => {
    setValidEnvironment();
    vi.stubEnv("S3_ENDPOINT", "https://storage.example.com");

    const { default: s3 } = await import(
      "@/database/lib/storage"
    );

    expect(S3Client).toHaveBeenCalledOnce();
    expect(S3Client).toHaveBeenCalledWith({
      region: "us-east-1",
      endpoint: "https://storage.example.com",
      credentials: {
        accessKeyId: "test-access-key",
        secretAccessKey: "test-secret-key",
      },
      forcePathStyle: true,
    });

    expect(s3).toBeDefined();
  });

  it.each([
    "S3_REGION",
    "S3_ACCESS_KEY_ID",
    "S3_SECRET_ACCESS_KEY",
  ])("throws when %s is missing", async (key) => {
    setValidEnvironment();
    vi.stubEnv(key, "");

    await expect(
      import("@/database/lib/storage"),
    ).rejects.toThrow("Missing storage environment variables");

    expect(S3Client).not.toHaveBeenCalled();
  });

  it.each([
    "S3_REGION",
    "S3_ACCESS_KEY_ID",
    "S3_SECRET_ACCESS_KEY",
  ])("throws when %s contains only whitespace", async (key) => {
    setValidEnvironment();
    vi.stubEnv(key, "   ");

    await expect(
      import("@/database/lib/storage"),
    ).rejects.toThrow("Missing storage environment variables");

    expect(S3Client).not.toHaveBeenCalled();
  });

  it("initializes without an optional endpoint", async () => {
    setValidEnvironment();

    const { default: s3 } = await import(
      "@/database/lib/storage"
    );

    expect(S3Client).toHaveBeenCalledOnce();
    expect(S3Client).toHaveBeenCalledWith({
      region: "us-east-1",
      endpoint: undefined,
      credentials: {
        accessKeyId: "test-access-key",
        secretAccessKey: "test-secret-key",
      },
      forcePathStyle: true,
    });

    expect(s3).toBeDefined();
  });
});
