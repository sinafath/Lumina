import { describe, expect, it, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import React from "react";

import H1 from "@/ui/components/Titles/H1";
import H2 from "@/ui/components/Titles/H2";

afterEach(() => cleanup());

describe("Title component behavior", () => {
  it("H1 renders its children", () => {
    render(<H1>heading</H1>);
    expect(screen.getByText("heading")).toBeTruthy();
  });
  it("H2 renders its children", () => {
    render(<H2>subheading</H2>);
    expect(screen.getByText("subheading")).toBeTruthy();
  });
});
