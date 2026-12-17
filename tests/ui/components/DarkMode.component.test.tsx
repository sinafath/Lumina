
import { describe, expect, it, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import React from "react";

const mocks = vi.hoisted(() => ({
  resolvedTheme: "light" as string | undefined,
  setTheme: vi.fn(),
}));

vi.mock("next-themes", () => ({
  useTheme: () => ({
    themes: ["light", "dark"],
    setTheme: mocks.setTheme,
    resolvedTheme: mocks.resolvedTheme,
  }),
}));

vi.mock("@/ui/components/Icons", () => ({
  MoonIcon: (props: React.SVGProps<SVGSVGElement>) => (
    <svg data-testid="moon-icon" {...props} />
  ),
  SunIcon: (props: React.SVGProps<SVGSVGElement>) => (
    <svg data-testid="sun-icon" {...props} />
  ),
}));

import { ModeToggle } from "@/ui/components/DarkMode/DarkMode";

beforeEach(() => {
  mocks.resolvedTheme = "light";
  vi.clearAllMocks();
});

afterEach(cleanup);

describe("ModeToggle", () => {
  it("renders MoonIcon when the resolved theme is light", () => {
    render(<ModeToggle />);

    expect(screen.getByTestId("moon-icon")).toBeInTheDocument();
    expect(screen.queryByTestId("sun-icon")).not.toBeInTheDocument();
  });

  it("switches to dark theme when MoonIcon is clicked", () => {
    render(<ModeToggle />);

    fireEvent.click(screen.getByTestId("moon-icon"));

    expect(mocks.setTheme).toHaveBeenCalledExactlyOnceWith("dark");
  });

  it("renders SunIcon when the resolved theme is dark", () => {
    mocks.resolvedTheme = "dark";

    render(<ModeToggle />);

    expect(screen.getByTestId("sun-icon")).toBeInTheDocument();
    expect(screen.queryByTestId("moon-icon")).not.toBeInTheDocument();
  });

  it("switches to light theme when SunIcon is clicked", () => {
    mocks.resolvedTheme = "dark";

    render(<ModeToggle />);

    fireEvent.click(screen.getByTestId("sun-icon"));

    expect(mocks.setTheme).toHaveBeenCalledExactlyOnceWith("light");
  });
});
