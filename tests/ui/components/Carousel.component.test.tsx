import { describe, expect, it, vi, afterEach } from "vitest";
import { render, cleanup } from "@testing-library/react";
import React from "react";

const mockGetCurrentLocale = vi.hoisted(() => vi.fn());
vi.mock("@/ui/lib/i18n/dictionaries", () => ({
  getCurrentLocale: mockGetCurrentLocale,
}));
vi.mock("next/navigation", () => ({
  useParams: () => ({ lang: "en" }),
}));

const mockAutoplay = vi.hoisted(() => vi.fn(() => ({ stop: vi.fn(), reset: vi.fn() })));

vi.mock("embla-carousel-autoplay", () => ({
  default: mockAutoplay,
}));

let capturedCarouselProps: { opts?: { breakpoints?: object } } | null = null;
vi.mock("@/ui/components/Base/carousel", () => ({
  Carousel: (props: { children?: React.ReactNode; opts?: { breakpoints?: object } }) => {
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



describe("Carousel component vulnerabilities", () => {

  it("does not create an autoplay plugin when autoPlay is false", () => {
    mockAutoplay.mockClear();
    render(
      <CarouselProvider>
        <Carousel autoPlay={false} />
      </CarouselProvider>,
    );
    expect(mockAutoplay).not.toHaveBeenCalled();
  });


});