"use client";
import { useCarouselContext } from "@/ui/components/Carousel/CarouselContext";
import { Carousel as CarouselComponent, CarouselOptions } from "@/ui/shadcn/carousel";
import Autoplay from "embla-carousel-autoplay";
import { ComponentProps, useRef } from "react";

type CarouselProps = ComponentProps<typeof CarouselComponent> &
{ align?: NonNullable<CarouselOptions>["align"], breakpoints?: boolean, autoPlay?: boolean }
function Carousel({ align ="center", autoPlay = false, breakpoints = true, ...props }: CarouselProps) {
    const { setApi } = useCarouselContext()
    const plugin = useRef(
        Autoplay({ delay: 2000, stopOnInteraction: false, jump: false })
    )
    const autoPlayProps = autoPlay ? {
        plugins: [plugin.current],
        onMouseEnter: plugin.current.stop,
        onMouseLeave: plugin.current.reset
    } :{}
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