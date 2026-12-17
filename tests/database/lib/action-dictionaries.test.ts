import { describe, expect, it, vi, beforeEach } from "vitest";

const mockCookies = vi.hoisted(() => vi.fn());
vi.mock("next/headers", () => ({
  cookies: () => mockCookies(),
}));

import getCurrentLocale, {
  getCurrentActionDictionary,
} from "@/database/lib/action-dictionaries";

beforeEach(() => {
  vi.clearAllMocks();
});

describe("action dictionaries behavior", () => {
  
  it('returns "en" when there is no locale cookie', async () => {
    mockCookies.mockResolvedValue({ get: () => undefined });

    await expect(getCurrentLocale()).resolves.toBe("en");
  });

  it("returns the cookie locale when it is valid", async () => {
    mockCookies.mockResolvedValue({ get: () => ({ value: "fa" }) });
    await expect(getCurrentLocale()).resolves.toBe("fa");
  });

  it("returns a dictionary for the selected locale", async () => {
    mockCookies.mockResolvedValue({ get: () => ({ value: "fa" }) });

    const result = await getCurrentActionDictionary();

    expect(result.locale).toBe("fa");
    expect(result.dictionary).toBeDefined();
  });
});
