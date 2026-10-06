"use client";
import Autoplay from "embla-carousel-autoplay";
import {useRef} from "react";
import CarouselComponent from "./Carousel";


function AutoplayCarousel({ children }: { children: React.ReactNode }) {
    const plugin = useRef(
        Autoplay({ delay: 2000, stopOnInteraction: false, jump: false })
    )
    return (
        <CarouselComponent
            className="w-full "
            plugins={[plugin.current]}
            onMouseEnter={plugin.current.stop}
            onMouseLeave={plugin.current.reset}>
            {children}
        </CarouselComponent>

    );
}

export default AutoplayCarousel;