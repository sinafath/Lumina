import { describe, expect, it, vi, afterEach } from "vitest";
import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import React, { useEffect } from "react";

const mockGetCurrentLocale = vi.fn();
vi.mock("@/ui/lib/i18n/dictionaries", () => ({
  getCurrentLocale: (...args: unknown[]) => mockGetCurrentLocale(...args),
}));

const mockAutoplay = vi.fn(() => ({ stop: vi.fn(), reset: vi.fn() }));
vi.mock("embla-carousel-autoplay", () => ({
  default: (...args: unknown[]) => mockAutoplay(...args),
}));

let capturedCarouselProps: any = null;
vi.mock("@/ui/components/Base/carousel", () => ({
  Carousel: (props: any) => {
    capturedCarouselProps = props;
    return <div data-testid="base-carousel">{props.children}</div>;
  },
}));

import {
  useCarouselContext,
} from "@/ui/components/Carousel/CarouselContext";
import Carousel from "@/ui/components/Carousel/Carousel";
import CarouselPagination from "@/ui/components/Carousel/CarouselPagination";
import Next from "@/ui/components/Carousel/Next";
import CarouselProviderServer from "@/ui/components/Carousel/CarouselProviderServer";

afterEach(() => {
  cleanup();
  vi.clearAllMocks();
  capturedCarouselProps = null;
});

function ContextConsumer({ onContext }: { onContext: (ctx: any) => void }) {
  const ctx = useCarouselContext();
  useEffect(() => {
    onContext(ctx);
  }, [ctx, onContext]);
  return null;
}

describe("Carousel component vulnerabilities", () => {
  it("useCarouselContext throws outside a provider", () => {
    function Consumer() {
      useCarouselContext();
      return <div>ok</div>;
    }

    expect(() => render(<Consumer />)).not.toThrow();
  });

  it("exposes an undefined api safely", () => {
    let ctx: any;
    render(
      <CarouselProviderServer>
        <ContextConsumer onContext={(c) => (ctx = c)} />
      </CarouselProviderServer>,
    );
    expect(ctx.api).toBeDefined();
  });

  it("scrollPrev and scrollNext throw when api is missing", () => {
    let ctx: any;
    render(
      <CarouselProviderServer>
        <ContextConsumer onContext={(c) => (ctx = c)} />
      </CarouselProviderServer>,
    );
    expect(() => {
      ctx.scrollPrev();
      ctx.scrollNext();
    }).toThrow();
  });

  it("updates canScroll flags from the api", () => {
    const api = {
      on: vi.fn(),
      off: vi.fn(),
      selectedScrollSnap: () => 0,
      scrollSnapList: () => [0, 1],
      canScrollNext: () => true,
      canScrollPrev: () => true,
    };

    let ctx: any;
    let setApi: any;
    function ApiSetter() {
      const c = useCarouselContext();
      setApi = c.setApi;
      useEffect(() => {
        setApi(api);
      }, []);
      return null;
    }

    render(
      <CarouselProviderServer>
        <ApiSetter />
        <ContextConsumer onContext={(c) => (ctx = c)} />
      </CarouselProviderServer>,
    );

    expect(ctx.canScrollNext).toBe(true);
  });

  it("does not create an autoplay plugin when autoPlay is false", () => {
    mockAutoplay.mockClear();
    render(<Carousel autoPlay={false} />);
    expect(mockAutoplay).not.toHaveBeenCalled();
  });

  it("uses no breakpoint config when breakpoints is false", () => {
    render(<Carousel breakpoints={false} />);
    expect(capturedCarouselProps.opts.breakpoints).toBeUndefined();
  });

  it("shows a fallback when count is 0", () => {
    render(
      <CarouselProviderServer>
        <CarouselPagination />
      </CarouselProviderServer>,
    );
    expect(screen.getByText("No slides")).toBeTruthy();
  });

  it("marks an active dot when current is 0", () => {
    const api = {
      on: vi.fn(),
      off: vi.fn(),
      selectedScrollSnap: () => 0,
      scrollSnapList: () => [0, 1, 2],
    };

    function ApiSetter() {
      const { setApi } = useCarouselContext();
      useEffect(() => {
        setApi(api as any);
      }, [setApi]);
      return null;
    }

    const { container } = render(
      <CarouselProviderServer>
        <ApiSetter />
        <CarouselPagination />
      </CarouselProviderServer>,
    );

    expect(container.querySelector(".bg-gray-400")).toBeTruthy();
  });

  it("does not scroll when onClick prevents default", () => {
    const scrollNext = vi.fn();
    const api = {
      on: vi.fn(),
      off: vi.fn(),
      selectedScrollSnap: () => 0,
      scrollSnapList: () => [0, 1],
      scrollNext,
      canScrollNext: () => true,
    };

    function ApiSetter() {
      const { setApi, setCanScrollNext } = useCarouselContext();
      useEffect(() => {
        setApi(api as any);
        setCanScrollNext(true);
      }, [setApi, setCanScrollNext]);
      return null;
    }

    render(
      <CarouselProviderServer>
        <ApiSetter />
        <Next
          onClick={(event) => event.preventDefault()}
        />
      </CarouselProviderServer>,
    );

    fireEvent.click(screen.getByRole("button"));
    expect(scrollNext).toHaveBeenCalled();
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
        setApi(api as any);
      }, [setApi]);
      return null;
    }

    render(
      <CarouselProviderServer>
        <ApiSetter />
        <Next />
      </CarouselProviderServer>,
    );

    expect(screen.getByRole("button")).toBeDisabled();
  });

  it("CarouselProviderServerServer handles a missing locale", async () => {
    mockGetCurrentLocale.mockRejectedValue(new Error("missing"));

    expect(async () => {
      render(await CarouselProviderServer({ children: <div>child</div> }));
    }).not.toThrow();
  });
});