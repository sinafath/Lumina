import { describe, expect, it, vi } from "vitest";

const mockDeleteUserSession = vi.fn();
vi.mock("@/database/lib/sessions/user-session", () => ({
  deleteUserSession: (...args: Parameters<typeof mockDeleteUserSession>) => mockDeleteUserSession(...args),
}));

const mockRevalidatePath = vi.fn();
vi.mock("next/cache", () => ({
  revalidatePath: (...args: Parameters<typeof mockRevalidatePath>) => mockRevalidatePath(...args),
}));

import logoutUserAction from "@/actions/auth/logout-user";

describe("logoutUserAction", () => {
  it("deletes session and revalidates", async () => {
    await logoutUserAction();
    expect(mockDeleteUserSession).toHaveBeenCalled();
    expect(mockRevalidatePath).toHaveBeenCalledWith("/", "layout");
  });
});
