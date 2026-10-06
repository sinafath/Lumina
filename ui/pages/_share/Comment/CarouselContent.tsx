import { CarouselContent as BaseCarouselContent } from "@/components/ui/carousel";
import { cn } from "@/lib/utils";
import type { ComponentProps } from "react";

function CarouselContent({
    className,
    ...props
}: ComponentProps<typeof BaseCarouselContent>) {
    return (
        <BaseCarouselContent
            className={cn(
                "ms-0 grid grid-flow-col gap-3 grid-rows-1 auto-cols-[100%] lg:grid-rows-2",
                className
            )}
            {...props}
        />
    );
}

export default CarouselContent;
