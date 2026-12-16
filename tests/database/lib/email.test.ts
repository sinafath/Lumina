import { describe, expect, it, vi, beforeEach } from "vitest";

const mockSendMail = vi.hoisted(() => vi.fn().mockResolvedValue({ messageId: "id" }));
vi.mock("nodemailer", () => ({
  default: { createTransport: () => ({ sendMail: mockSendMail }) },
}));

import { sendPasswordResetEmail } from "@/database/lib/email";

beforeEach(() => {
  vi.clearAllMocks();
  mockSendMail.mockResolvedValue({ messageId: "id" });
});

describe("email behavior", () => {
  it("sends a reset email for a valid address", async () => {
    const result = await sendPasswordResetEmail({
      to: "a@b.com",
      resetLink: "https://example.com/reset?token=abc",
    });

    expect(result.success).toBe(true);
    expect(mockSendMail).toHaveBeenCalledWith(
      expect.objectContaining({ to: "a@b.com" }),
    );
  });
});
