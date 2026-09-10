"use client";
import { useCarouselContext } from "@/components/Carousel/CarouselContext";
import { CarouselApi, Carousel as CarouselComponent } from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import {useEffect, useRef, useState } from "react";


function Carousel({ children }: { children: React.ReactNode }) {
    const plugin = useRef(
        Autoplay({ delay: 2000, stopOnInteraction: false, jump: false })
    )
    const [api, setApi] = useState<CarouselApi>()
    const { setCurrent, setCount } = useCarouselContext()
    useEffect(() => {
        if (!api) {
            return
        }
        setCount(api.scrollSnapList().length)
        setCurrent(api.selectedScrollSnap() + 1)
        api.on("select", () => {
            setCurrent(api.selectedScrollSnap() + 1)
        })
    }, [api])
    return (
        <CarouselComponent
            setApi={setApi}
            className="w-full "
            opts={{ loop: true, duration: 60, breakpoints: { "(min-width: 1024px)": { active: false } } }}
            plugins={[plugin.current]}
            onMouseEnter={plugin.current.stop}
            onMouseLeave={plugin.current.reset}>
            {children}
        </CarouselComponent>

    );
}

export default Carousel;