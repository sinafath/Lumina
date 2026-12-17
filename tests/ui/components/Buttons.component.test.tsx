import { describe, expect, it, vi, afterEach } from "vitest";
import { render, screen, fireEvent, cleanup, waitFor } from "@testing-library/react";
import GoogleButton from "@/ui/components/Buttons/GoogleButton";

import { Button } from "@/ui/components/Buttons";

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
vi.mock("@/ui/components/Base/spinner", () => ({
  Spinner: () => <span data-testid="spinner" />,
}));

afterEach(() => {
  cleanup();
  vi.clearAllMocks();
});


describe("Button", () => {
  it("renders children", () => {
    render(<Button>Submit</Button>);

    expect(screen.getByRole("button", { name: "Submit" }))
      .toBeInTheDocument();
  });

  it("calls onClick when clicked", () => {
    const onClick = vi.fn();

    render(<Button onClick={onClick}>Submit</Button>);

    fireEvent.click(screen.getByRole("button"));

    expect(onClick).toHaveBeenCalledOnce();
  });

  it("does not call onClick when disabled", () => {
    const onClick = vi.fn();

    render(
      <Button disabled onClick={onClick}>
        Submit
      </Button>,
    );

    const button = screen.getByRole("button");

    expect(button).toBeDisabled();

    fireEvent.click(button);

    expect(onClick).not.toHaveBeenCalled();
  });

  it("disables button when loading is true", () => {
    render(<Button loading>Submit</Button>);
    const button = screen.getByRole("button");
    fireEvent.click(button);
    expect(button.closest("button")).toBeDisabled();
  });

  it("renders Spinner when loading", () => {
    render(<Button loading>Submit</Button>);

    expect(screen.getByTestId("spinner")).toBeInTheDocument();
  });
});

describe("GoogleButton", () => {
  it("GoogleButton shows an error state when the action rejects", async () => {
    mockSignInWithGoogle.mockRejectedValue(new Error("fail"));

    render(<GoogleButton label="Sign in" />);
    fireEvent.click(screen.getByText("Sign in"));
    expect(await screen.findByText("Sign in failed")).toBeInTheDocument();
  });

  it("GoogleButton prevents repeated clicks", async () => {
    let resolveAction: () => void = () => { };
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


});