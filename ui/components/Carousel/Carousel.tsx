"use client";
import { useCarouselContext } from "@/ui/components/Carousel/CarouselContext";
import { Carousel as CarouselComponent, CarouselOptions } from "@/ui/components/Base/carousel";
import Autoplay from "embla-carousel-autoplay";
import { ComponentProps, useMemo } from "react";

type CarouselProps = ComponentProps<typeof CarouselComponent> &
{ align?: NonNullable<CarouselOptions>["align"], breakpoints?: boolean, autoPlay?: boolean }

function Carousel({ align = "center", autoPlay = false, breakpoints = true, ...props }: CarouselProps) {
    const { setApi } = useCarouselContext()
    const autoPlayProps = useMemo(() => {
        if (!autoPlay) return {}
        const plugin = Autoplay({ delay: 2000, stopOnInteraction: false, jump: false })
        return {
            plugins: [plugin],
            onMouseEnter: plugin.stop,
            onMouseLeave: plugin.reset,
        }
    }, [autoPlay])

    return (
        <CarouselComponent
            className="w-full"
            setApi={setApi}
            opts={{
                loop: true,
                breakpoints: breakpoints ? { "(min-width: 1024px)": { active: false } } : {}
                , align: align
            }}
            {...autoPlayProps}
            {...props} />
    );
}


export default Carousel;