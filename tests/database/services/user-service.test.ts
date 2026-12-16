import { describe, expect, it, vi, beforeEach } from "vitest";

const mockGetProfileByUserId = vi.fn().mockResolvedValue(null);
const mockDeleteUser = vi.fn().mockResolvedValue(undefined);
const mockGetUserById = vi.fn().mockResolvedValue({ id: 1, email: "u@example.com" });
const mockGetUserByEmail = vi.fn().mockResolvedValue(null);
const mockCreateUserRepository = vi.fn().mockResolvedValue({ id: 1, email: "u@example.com" });

vi.mock("@/database/repositories", () => ({
  getProfileByUserId: (...args: unknown[]) => mockGetProfileByUserId(...args),
  deleteUser: (...args: unknown[]) => mockDeleteUser(...args),
  getUserById: (...args: unknown[]) => mockGetUserById(...args),
  getUserByEmail: (...args: unknown[]) => mockGetUserByEmail(...args),
  createUser: (...args: unknown[]) => mockCreateUserRepository(...args),
}));

const mockEnforceIpRateLimit = vi.fn().mockResolvedValue(undefined);
vi.mock("@/database/lib/rate-limit/rate-limit-guard", () => ({
  enforceIpRateLimit: (...args: unknown[]) => mockEnforceIpRateLimit(...args),
}));

import { createUser } from "@/database/services/user-service";

beforeEach(() => {
  vi.clearAllMocks();
  mockEnforceIpRateLimit.mockResolvedValue(undefined);
  mockGetProfileByUserId.mockResolvedValue(null);
  mockDeleteUser.mockResolvedValue(undefined);
  mockGetUserById.mockResolvedValue({ id: 1, email: "u@example.com" });
  mockGetUserByEmail.mockResolvedValue(null);
  mockCreateUserRepository.mockResolvedValue({ id: 1, email: "u@example.com" });
});

describe("user-service vulnerability 14: createUser mass assignment", () => {
  it("rejects arbitrary restricted fields such as role", async () => {
    await expect(
      createUser({ email: "new@example.com", role: "ADMIN" } as never),
    ).rejects.toThrow();
  });
});