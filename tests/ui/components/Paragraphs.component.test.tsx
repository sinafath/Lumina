import { describe, expect, it, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import React from "react";

import ParagraphSmall from "@/ui/components/Paragraphs/ParagraphSmall";
import ParagraphBig from "@/ui/components/Paragraphs/ParagraphBig";
import ParagraphGray from "@/ui/components/Paragraphs/ParagraphGray";

afterEach(() => cleanup());

describe("Paragraph component behavior", () => {
  it("ParagraphSmall renders its children", () => {
    render(<ParagraphSmall>small</ParagraphSmall>);
    expect(screen.getByText("small")).toBeTruthy();
  });
  it("ParagraphBig renders its children", () => {
    render(<ParagraphBig>big</ParagraphBig>);
    expect(screen.getByText("big")).toBeTruthy();
  });
  it("ParagraphGray renders its children", () => {
    render(<ParagraphGray>gray</ParagraphGray>);
    expect(screen.getByText("gray")).toBeTruthy();
  });
});
