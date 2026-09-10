"use client";
import { useCarouselContext } from "@/components/Carousel/CarouselContext";
import { CarouselApi, Carousel as CarouselComponent } from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { ComponentProps, useEffect, useRef, useState } from "react";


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