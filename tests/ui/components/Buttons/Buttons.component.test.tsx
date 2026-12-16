import { describe, expect, it, vi, afterEach } from "vitest";
import { render, screen, fireEvent, cleanup, waitFor } from "@testing-library/react";
import React from "react";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ replace: vi.fn(), push: vi.fn() }),
  usePathname: () => "/",
  useSearchParams: () => new URLSearchParams(""),
}));

const mockSignInWithGoogle = vi.fn();
vi.mock("@/actions/auth/google-auth", () => ({
  default: (...args: unknown[]) => mockSignInWithGoogle(...args),
}));

const mockGetCurrentDictionary = vi.fn();
vi.mock("@/ui/lib/i18n/dictionaries", () => ({
  getCurrentDictionary: (...args: unknown[]) => mockGetCurrentDictionary(...args),
}));

import { Button, Link as ButtonLink } from "@/ui/components/Buttons";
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

    const element = await MoreLink({ link: true } as never);
    expect(() => render(element)).toThrow(
      "MoreLink requires href when link is true",
    );
  });

  it("MoreLink prefixes absolute URLs with the locale", async () => {
    mockGetCurrentDictionary.mockResolvedValue({
      locale: "en",
      dictionary: { experience: { more: "More" } },
    });

    render(await MoreLink({ href: "https://example.com", link: true }));

    expect(screen.getByRole("link").getAttribute("href")).toBe(
      "/en/https://example.com",
    );
  });

  it("MoreLink handles a missing dictionary", async () => {
    mockGetCurrentDictionary.mockRejectedValue(new Error("missing"));

    let threw = false;
    try {
      await MoreLink({ href: "/x", link: true });
    } catch {
      threw = true;
    }
    expect(threw).toBe(false);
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

  it("Button throws for an unknown theme", () => {
    expect(() =>
      render(<Button theme={"purple" as never}>Save</Button>),
    ).toThrow();
  });

  it("Button throws for an unknown size", () => {
    expect(() =>
      render(<Button size={"huge" as never}>Save</Button>),
    ).toThrow();
  });

  it("Button throws when children is an element", () => {
    expect(() =>
      render(<Button>{<span>icon</span>}</Button>),
    ).toThrow();
  });

  it("Button keeps disabled false when loading is true", () => {
    render(<Button disabled={false} loading>Save</Button>);
    expect((screen.getByText("Save").closest("button") as HTMLButtonElement).disabled).toBe(
      false,
    );
  });

  it("Button renders both icon and arrow when both are provided", () => {
    render(
      <Button hasArrowIcon icon={<span>icon</span>}>
        Save
      </Button>,
    );
    expect(screen.getByText("icon")).toBeTruthy();
    expect(document.querySelector("svg")).toBeTruthy();
  });

  it("Link throws for invalid theme or size", () => {
    expect(() =>
      render(<ButtonLink theme={"purple" as never} size={"huge" as never} href="/">
        Home
      </ButtonLink>),
    ).toThrow();
  });
});