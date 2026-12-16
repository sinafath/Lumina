import { describe, expect, it, vi, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import React from "react";

let capturedImageProps: { alt?: string } | null = null;
vi.mock("@/ui/components/Image/Image", () => ({
  default: (props: { alt?: string }) => {
    capturedImageProps = props;
    return <div role="img">{props.alt}</div>;
  },
}));

vi.mock("@/ui/components/Base/carousel", () => ({
  CarouselItem: ({ children, ...props }: React.ComponentProps<"div">) => <div {...props}>{children}</div>,
}));

import {
  CardImage,
  Metadata,
  Rating,
  CarouselCard,
  Cards,
  CardDetails,
  DetailsRow,
  WrapperImage,
} from "@/ui/components/Card";

afterEach(() => {
  cleanup();
  vi.clearAllMocks();
  capturedImageProps = null;
});

describe("Card component vulnerabilities", () => {
  it("CardImage shows a fallback when src is missing", () => {
    render(<CardImage alt="photo" />);
    expect(screen.getByText("No image")).toBeTruthy();
  });

  it("CardImage handles an empty alt", () => {
    expect(() => render(<CardImage src="/x.png" alt="" />)).toThrow();
  });

  it("CardImage handles an invalid sizes value", () => {
    expect(() =>
      render(<CardImage src="/x.png" alt="photo" sizes={"bad" as never} />),
    ).toThrow();
  });

  it("Metadata renders an element child", () => {
    expect(() =>
      render(<Metadata><span>node</span></Metadata> as never),
    ).toThrow();
  });

  it("Rating shows a fallback when empty", () => {
    render(<Rating />);
    expect(screen.getByText("No rating")).toBeTruthy();
  });

  it("CarouselCard throws outside a carousel", () => {
    expect(() => render(<CarouselCard>child</CarouselCard>)).toThrow();
  });

  it("Cards lets a custom class override borders", () => {
    render(<Cards className="border-0">child</Cards>);
    const el = screen.getByText("child").parentElement as HTMLElement;
    expect(el.className).toContain("border-gray-400");
  });

  it("CardDetails handles missing children", () => {
    render(<CardDetails />);
    expect(screen.getByText("No details")).toBeTruthy();
  });

  it("DetailsRow handles missing children", () => {
    render(<DetailsRow />);
    expect(screen.getByText("No details")).toBeTruthy();
  });

  it("WrapperImage handles missing children", () => {
    render(<WrapperImage />);
    expect(screen.getByText("No content")).toBeTruthy();
  });
});