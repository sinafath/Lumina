import { describe, expect, it, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import React from "react";

import ProgressSteps from "@/ui/components/ProgressSteps/ProgressSteps";

afterEach(() => cleanup());

describe("ProgressSteps component behavior", () => {
  it("renders one number per step", () => {
    render(<ProgressSteps steps={["A", "B", "C"]} currentStep={0} />);
    expect(screen.getByText("1")).toBeTruthy();
    expect(screen.getByText("2")).toBeTruthy();
    expect(screen.getByText("3")).toBeTruthy();
  });

  it("renders step labels", () => {
    render(<ProgressSteps steps={["First", "Second"]} currentStep={0} />);
    expect(screen.getByText("First")).toBeTruthy();
    expect(screen.getByText("Second")).toBeTruthy();
  });

  it("keeps future steps numbered", () => {
    render(
      <ProgressSteps steps={["A", "B", "C"]} currentStep={1} />,
    );

    expect(screen.getByText("3")).toBeInTheDocument();
  });

  it("replaces completed step numbers with checkmarks", () => {
    render(
      <ProgressSteps steps={["A", "B", "C"]} currentStep={1} />,
    );

    expect(screen.queryByText("1")).not.toBeInTheDocument();
    expect(screen.getByText("2")).toBeInTheDocument();
    expect(screen.getByText("3")).toBeInTheDocument();
  });
});
