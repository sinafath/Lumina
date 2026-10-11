import { Carousel } from "@/ui/components/Carousel";
import type { ComponentProps } from "react";

function CarouselFrame({ className = "", ...props }: ComponentProps<typeof Carousel>) {
    return <Carousel className={`lg:h-[stretch] ${className}`} {...props} />;
}

export default CarouselFrame;