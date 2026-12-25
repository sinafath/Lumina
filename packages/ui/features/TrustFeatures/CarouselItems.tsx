import { cn } from "@/ui/lib/utils";
import { CarouselContent } from "@/ui/components/Base/carousel";
import type { ComponentProps } from "react";

function CarouselItems({
    className = "",
    wrapperClassName = "",
    ...props
}: ComponentProps<typeof CarouselContent>) {
    return (
        <CarouselContent
            wrapperClassName={cn(`lg:h-[stretch]`,wrapperClassName)}
            className={cn(`lg:gap-3 lg:h-[stretch] lg:grid lg:grid-cols-2`, className)}
            {...props}
        />
    );
}

export default CarouselItems;