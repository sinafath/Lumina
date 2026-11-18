import { cn } from "@/ui/lib/utils";
import CarouselPaginationBase from "@/ui/components/Carousel/CarouselPagination";
import CarouselPaginationContainerBase from "@/ui/components/Carousel/CarouselPaginationContainer";
import PreviousControl from "@/ui/components/Carousel/Previous";
import NextControl from "@/ui/components/Carousel/Next";
import { CarouselContent as SharedCarouselContent } from "@/ui/components/Base/carousel";
import type { ComponentProps, ComponentPropsWithoutRef } from "react";

function Previous({ className = "", ...props }: ComponentProps<typeof PreviousControl>) {
    return (
        <PreviousControl
            className={cn(
                "absolute inset-s-3 top-1/2 z-10 hidden -translate-y-1/2 border-0 hover:border lg:flex",
                className,
            )}
            {...props}
        />
    );
}

function Next({ className = "", ...props }: ComponentProps<typeof NextControl>) {
    return (
        <NextControl
            className={cn(
                "absolute inset-e-3 top-1/2 z-10 hidden -translate-y-1/2 border-0 hover:border lg:flex",
                className,
            )}
            {...props}
        />
    );
}

function CarouselContent({
    className = "",
    ...props
}: ComponentProps<typeof SharedCarouselContent>) {
    return (
        <SharedCarouselContent
            className={cn("lg:w-full", className)}
            {...props}
        />
    );
}

function CarouselPaginationContainer({
    className = "",
    ...props
}: ComponentProps<typeof CarouselPaginationContainerBase>) {
    return (
        <CarouselPaginationContainerBase
            className={cn("h-fit", className)}
            {...props}
        />
    );
}

function CarouselPagination({
    className = "",
    ...props
}: ComponentProps<typeof CarouselPaginationBase>) {
    return (
        <CarouselPaginationBase
            className={cn("p-0", className)}
            {...props}
        />
    );
}

function CarouselViewport({
    className = "",
    ...props
}: ComponentPropsWithoutRef<"div">) {
    return <div className={cn("w-full", className)} {...props} />;
}

export {
    CarouselContent,
    CarouselPagination,
    CarouselPaginationContainer,
    CarouselViewport,
    Next,
    Previous,
};
