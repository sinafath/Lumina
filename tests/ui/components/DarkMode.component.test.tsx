import { describe, expect, it, vi, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import React from "react";

const mockSetTheme = vi.fn();
vi.mock("next-themes", () => ({
  useTheme: () => ({
    themes: ["light", "dark"],
    setTheme: mockSetTheme,
    resolvedTheme: "light",
  }),
}));

import { ModeToggle } from "@/ui/components/DarkMode/DarkMode";

afterEach(() => {
  cleanup();
  vi.clearAllMocks();
});

describe("DarkMode component behavior", () => {
  it("renders an icon in light theme", () => {
    const { container } = render(<ModeToggle />);
    expect(container.querySelector("svg")).toBeTruthy();
  });
});
