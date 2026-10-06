"use client";
import { useCarouselContext } from "@/components/Carousel/CarouselContext";
import { Carousel as CarouselComponent } from "@/components/ui/carousel";
import { ComponentProps } from "react";


function Carousel(props: ComponentProps<typeof CarouselComponent>) {
    const { setApi } = useCarouselContext()
    return (
        <CarouselComponent
        
            setApi={setApi}
            opts={{ loop: true, breakpoints: { "(min-width: 1024px)": { active: false } } }}
            {...props} />

    );
}

export default Carousel;