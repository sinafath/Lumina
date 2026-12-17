import { describe, expect, it, vi, afterEach } from "vitest";
import { render, cleanup } from "@testing-library/react";
import React from "react";

const mockAutoplay = vi.hoisted(() =>
  vi.fn(() => ({
    stop: vi.fn(),
    reset: vi.fn(),
  })),
);

vi.mock("embla-carousel-autoplay", () => ({
  default: mockAutoplay,
}));

let capturedCarouselProps: {
  opts?: {
    breakpoints?: object;
  };
  plugins?: unknown[];
} | null = null;

vi.mock("@/ui/components/Base/carousel", () => ({
  Carousel: (props: {
    children?: React.ReactNode;
    opts?: { breakpoints?: object };
    plugins?: unknown[];
  }) => {
    capturedCarouselProps = props;
    return <div data-testid="base-carousel">{props.children}</div>;
  },
}));

import CarouselProvider from "@/ui/components/Carousel/CarouselContext";
import Carousel from "@/ui/components/Carousel/Carousel";

afterEach(() => {
  cleanup();
  vi.clearAllMocks();
  capturedCarouselProps = null;
});

describe("Carousel", () => {
  it("does not initialize autoplay by default", () => {
    render(
      <CarouselProvider>
        <Carousel />
      </CarouselProvider>,
    );

    expect(mockAutoplay).not.toHaveBeenCalled();
  });

  it("does not initialize autoplay when disabled", () => {
    render(
      <CarouselProvider>
        <Carousel autoPlay={false} />
      </CarouselProvider>,
    );

    expect(mockAutoplay).not.toHaveBeenCalled();
  });

  it("initializes autoplay when enabled", () => {
    render(
      <CarouselProvider>
        <Carousel autoPlay />
      </CarouselProvider>,
    );

    expect(mockAutoplay).toHaveBeenCalledWith({
      delay: 2000,
      stopOnInteraction: false,
      jump: false,
    });
  });

  it("enables breakpoints by default", () => {
    render(
      <CarouselProvider>
        <Carousel />
      </CarouselProvider>,
    );

    expect(capturedCarouselProps?.opts?.breakpoints).toEqual({
      "(min-width: 1024px)": { active: false },
    });
  });

  it("disables breakpoints when breakpoints is false", () => {
    render(
      <CarouselProvider>
        <Carousel breakpoints={false} />
      </CarouselProvider>,
    );

    expect(capturedCarouselProps?.opts?.breakpoints).toEqual({});
  });
});