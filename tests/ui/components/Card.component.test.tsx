import { describe, expect, it, afterEach, vi } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import React from "react";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ replace: vi.fn(), push: vi.fn() }),
  usePathname: () => "/",
  useSearchParams: () => new URLSearchParams(""),
}));
import Cards from "@/ui/components/Card/Cards";
import Metadata from "@/ui/components/Card/Metadata";
import Rating from "@/ui/components/Card/Rating";
import CardDetails from "@/ui/components/Card/CardDetails";
import DetailsRow from "@/ui/components/Card/DetailsRow";
import { WrapperImage } from "@/ui/components/Card/CardImage";

afterEach(() => cleanup());

describe("Card component behavior", () => {
  it("Cards renders its children", () => {
    render(<Cards>child</Cards>);
    expect(screen.getByText("child")).toBeTruthy();
  });

  it("Metadata renders its text", () => {
    render(<Metadata>hello</Metadata>);
    expect(screen.getByText("hello")).toBeTruthy();
  });

  it("Rating renders its children", () => {
    render(<Rating>4.5</Rating>);
    expect(screen.getByText("4.5")).toBeTruthy();
  });

  it("CardDetails renders its children", () => {
    render(<CardDetails>details</CardDetails>);
    expect(screen.getByText("details")).toBeTruthy();
  });

  it("DetailsRow renders its children", () => {
    render(<DetailsRow>row</DetailsRow>);
    expect(screen.getByText("row")).toBeTruthy();
  });

  it("WrapperImage renders its children", () => {
    render(<WrapperImage>wrapped</WrapperImage>);
    expect(screen.getByText("wrapped")).toBeTruthy();
  });
});
