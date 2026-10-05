import { CarouselContent } from "@/components/ui/carousel";
import type { ComponentProps } from "react";

function CarouselItems({
    className = "",
    wrapperClassName = "",
    ...props
}: ComponentProps<typeof CarouselContent>) {
    return (
        <CarouselContent
            wrapperClassName={`lg:h-[stretch] ${wrapperClassName}`}
            className={`lg:gap-3 lg:h-[stretch] lg:grid lg:grid-cols-2 ${className}`}
            {...props}
        />
    );
}

export default CarouselItems;