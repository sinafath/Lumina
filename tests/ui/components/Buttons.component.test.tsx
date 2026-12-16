import { describe, expect, it, vi, afterEach } from "vitest";
import { render, screen, fireEvent, cleanup, waitFor } from "@testing-library/react";
import React from "react";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ replace: vi.fn(), push: vi.fn() }),
  usePathname: () => "/",
  useSearchParams: () => new URLSearchParams(""),
}));

const mockSignInWithGoogle = vi.hoisted(() => vi.fn());
vi.mock("@/actions/auth/google-auth", () => ({
  default: mockSignInWithGoogle,
}));

const mockGetCurrentDictionary = vi.hoisted(() => vi.fn());
vi.mock("@/ui/lib/i18n/dictionaries", () => ({
  getCurrentDictionary: mockGetCurrentDictionary,
}));

import { Button } from "@/ui/components/Buttons";
import GoogleButton from "@/ui/components/Buttons/GoogleButton";
import MoreLink from "@/ui/components/Links/MoreLink";

afterEach(() => {
  cleanup();
  vi.clearAllMocks();
});

describe("Buttons and Links vulnerabilities", () => {
  it("MoreLink throws when link is true but href is missing", async () => {
    mockGetCurrentDictionary.mockResolvedValue({
      locale: "en",
      dictionary: { experience: { more: "More" } },
    });

    await expect(MoreLink({ link: true } as never)).rejects.toThrow(
      "MoreLink requires href when link is true",
    );
  });


  it("GoogleButton shows an error state when the action rejects", async () => {
    mockSignInWithGoogle.mockRejectedValue(new Error("fail"));

    render(<GoogleButton label="Sign in" />);
    fireEvent.click(screen.getByText("Sign in"));

    await waitFor(() =>
      expect(screen.getByText("Sign in failed")).toBeTruthy(),
    );
  });

  it("GoogleButton prevents repeated clicks", async () => {
    let resolveAction: () => void = () => {};
    mockSignInWithGoogle.mockReturnValue(
      new Promise<void>((resolve) => {
        resolveAction = resolve;
      }),
    );

    render(<GoogleButton label="Sign in" />);
    const button = screen.getByText("Sign in");
    fireEvent.click(button);
    fireEvent.click(button);

    expect(mockSignInWithGoogle).toHaveBeenCalledTimes(1);
    resolveAction();
  });

  it("Button keeps disabled false when loading is true", () => {
    render(<Button disabled={false} loading>Save</Button>);
    expect((screen.getByText("Save").closest("button") as HTMLButtonElement).disabled).toBe(
      false,
    );
  });

});