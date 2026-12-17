
import { describe, expect, it, afterEach } from "vitest";
import { render, screen, fireEvent, cleanup } from "@testing-library/react";

import Checkbox from "@/ui/components/Checkbox/Checkbox";

afterEach(cleanup);

describe("Checkbox", () => {
  it("renders unchecked by default", () => {
    render(<Checkbox label="Accept terms" />);

    expect(screen.getByRole("checkbox")).not.toBeChecked();
  });

  it("can be checked by clicking", () => {
    render(<Checkbox label="Accept terms" />);

    const checkbox = screen.getByRole("checkbox");

    fireEvent.click(checkbox);

    expect(checkbox).toBeChecked();
  });

  it("renders the provided label", () => {
    render(<Checkbox label="Accept terms" />);

    expect(screen.getByText("Accept terms")).toBeInTheDocument();
  });
  
  it("can be checked by clicking its label", () => {
    render(<Checkbox label="Accept terms" />);

    fireEvent.click(screen.getByText("Accept terms"));

    expect(screen.getByRole("checkbox")).toBeChecked();
  });
  it("can be unchecked by clicking again", () => {
    render(<Checkbox label="Accept terms" />);

    const checkbox = screen.getByRole("checkbox");

    fireEvent.click(checkbox);
    fireEvent.click(checkbox);

    expect(checkbox).not.toBeChecked();
  });
});
