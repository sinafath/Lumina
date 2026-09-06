"use client";
import { Carousel as CarouselComponent } from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { useRef } from "react";

function Carousel({ children }: { children: React.ReactNode }) {
      const plugin = useRef(
        Autoplay({ delay: 2000, stopOnInteraction: true })
    )
    return (
           <CarouselComponent
                    plugins={[plugin.current]}
                    onMouseEnter={plugin.current.stop}
                    onMouseLeave={plugin.current.reset}>
            {children}
        </CarouselComponent>
    );
}

export default Carousel;