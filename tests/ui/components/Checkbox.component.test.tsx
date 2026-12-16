import { describe, expect, it, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import React from "react";

import Checkbox from "@/ui/components/Checkbox/Checkbox";

afterEach(() => cleanup());

describe("Checkbox component behavior", () => {
  it("renders the provided label", () => {
    render(<Checkbox label="Accept terms" />);
    expect(screen.getByText("Accept terms")).toBeTruthy();
  });
});
