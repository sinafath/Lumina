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

import { createUser, getProfile, deleteUserAccount } from "@/database/services/user-service";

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

// --- happy paths and normal rules ---

describe("user-service: getProfile", () => {
  it("returns profile for a valid user id", async () => {
    mockGetProfileByUserId.mockResolvedValue({ firstName: "John", lastName: "Doe" });
    const result = await getProfile(1);
    expect(result).toEqual({ firstName: "John", lastName: "Doe" });
  });

  it("returns null for invalid user id", async () => {
    const result = await getProfile(0);
    expect(result).toBeNull();
    expect(mockGetProfileByUserId).not.toHaveBeenCalled();
  });

  it("returns null when profile is missing", async () => {
    mockGetProfileByUserId.mockResolvedValue(null);
    const result = await getProfile(1);
    expect(result).toBeNull();
  });
});

describe("user-service: deleteUserAccount", () => {
  it("deletes an existing user", async () => {
    mockGetUserById.mockResolvedValue({ id: 1, email: "u@example.com" });
    mockDeleteUser.mockResolvedValue(undefined);
    await expect(deleteUserAccount(1)).resolves.toBeUndefined();
    expect(mockDeleteUser).toHaveBeenCalledWith(1);
  });

  it("throws for invalid user id", async () => {
    await expect(deleteUserAccount(0)).rejects.toThrow("Invalid user id");
  });

  it("throws when user is not found", async () => {
    mockGetUserById.mockResolvedValue(null);
    await expect(deleteUserAccount(999)).rejects.toThrow("User not found");
  });
});

describe("user-service: createUser", () => {
  it("creates a user with valid data", async () => {
    mockGetUserByEmail.mockResolvedValue(null);
    mockCreateUserRepository.mockResolvedValue({ id: 2, email: "new@example.com" });
    const result = await createUser({ email: "new@example.com" });
    expect(result).toEqual({ id: 2, email: "new@example.com" });
  });

  it("throws when email is already in use", async () => {
    mockGetUserByEmail.mockResolvedValue({ id: 1, email: "taken@example.com" });
    await expect(createUser({ email: "taken@example.com" })).rejects.toThrow("Email already in use");
  });

  it("throws when repository reports duplicate email", async () => {
    mockGetUserByEmail.mockResolvedValue(null);
    mockCreateUserRepository.mockRejectedValue({ code: "P2002" });
    await expect(createUser({ email: "new@example.com" })).rejects.toThrow("Email already in use");
  });
});