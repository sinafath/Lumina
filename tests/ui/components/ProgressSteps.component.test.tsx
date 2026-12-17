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

  it("shows a check mark for completed steps", () => {
    const { container } = render(
      <ProgressSteps steps={["A", "B"]} currentStep={2} />,
    );
    expect(container.querySelectorAll("svg").length).toBeGreaterThan(0);
  });

  it("Current step is visually distinguished", () => {
    const { container } = render(
      <ProgressSteps steps={["A", "B", "C"]} currentStep={1} />,
    );
    expect(container.querySelector('[aria-current="step"]')).toBeTruthy();
    expect(container.querySelector('[data-current="true"]')).toBeTruthy();
  });

  it("Future steps are not marked completed", () => {
    const { container } = render(
      <ProgressSteps steps={["A", "B", "C"]} currentStep={1} />,
    );
    expect(screen.getByText("3")).toBeTruthy();
    expect(container.querySelectorAll("svg").length).toBe(1);
  });
});
