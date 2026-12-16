import { describe, expect, it, vi, afterEach } from "vitest";
import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import React, { useEffect } from "react";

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

import CarouselProvider, {
  useCarouselContext,
} from "@/ui/components/Carousel/CarouselContext";
import Carousel from "@/ui/components/Carousel/Carousel";
import CarouselPagination from "@/ui/components/Carousel/CarouselPagination";
import Next from "@/ui/components/Carousel/Next";

afterEach(() => {
  cleanup();
  vi.clearAllMocks();
  capturedCarouselProps = null;
});

function ContextConsumer({ onContext }: { onContext: (ctx: ReturnType<typeof useCarouselContext>) => void }) {
  const ctx = useCarouselContext();
  useEffect(() => {
    onContext(ctx);
  }, [ctx, onContext]);
  return null;
}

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

  it("shows a fallback when count is 0", () => {
    render(
      <CarouselProvider>
        <CarouselPagination />
      </CarouselProvider>,
    );
    expect(screen.getByText("No slides")).toBeTruthy();
  });

  it("disables Next until the api reports it can scroll", () => {
    const api = {
      on: vi.fn(),
      off: vi.fn(),
      selectedScrollSnap: () => 0,
      scrollSnapList: () => [0, 1],
      canScrollNext: () => true,
    };

    function ApiSetter() {
      const { setApi } = useCarouselContext();
      useEffect(() => {
        setApi?.(api as never);
      }, [setApi]);
      return null;
    }

    render(
      <CarouselProvider>
        <ApiSetter />
        <Next />
      </CarouselProvider>,
    );

    expect(screen.getByRole("button")).toBeDisabled();
  });
});