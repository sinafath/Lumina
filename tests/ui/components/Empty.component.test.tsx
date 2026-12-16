import { describe, expect, it, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import React from "react";

import Empty from "@/ui/components/Empty";

afterEach(() => cleanup());

describe("Empty component behavior", () => {
  it("renders a container", () => {
    const { container } = render(<Empty />);
    expect(container.firstChild).toBeTruthy();
  });
});
