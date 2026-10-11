import { cn } from "@/lib/utils";
import CarouselPaginationBase from "@/ui/components/Carousel/CarouselPagination";
import CarouselPaginationContainerBase from "@/ui/components/Carousel/CarouselPaginationContainer";
import PreviousControl from "@/ui/components/Carousel/Previous";
import NextControl from "@/ui/components/Carousel/Next";
import { CarouselContent as SharedCarouselContent } from "@/ui/shadcn/carousel";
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

function DetailSectionContainer({
    className = "",
    ...props
}: ComponentPropsWithoutRef<"section">) {
    return (
        <section
            className={cn("flex w-full flex-col border border-[#AAA]", className)}
            {...props}
        />
    );
}

function GalleryContainer({
    className = "",
    ...props
}: ComponentPropsWithoutRef<"div">) {
    return (
        <div
            className={cn(
                "relative flex w-full flex-col items-center justify-center gap-2.5 border-b border-[#AAA] p-3",
                className,
            )}
            {...props}
        />
    );
}

function CarouselFrame({
    className = "",
    ...props
}: ComponentPropsWithoutRef<"div">) {
    return (
        <div className={cn("relative w-full", className)} {...props} />
    );
}

function CarouselViewport({
    className = "",
    ...props
}: ComponentPropsWithoutRef<"div">) {
    return <div className={cn("w-full", className)} {...props} />;
}

function ImageFrame({
    className = "",
    ...props
}: ComponentPropsWithoutRef<"div">) {
    return (
        <div
            className={cn("relative h-84.75 w-full lg:h-118.25", className)}
            {...props}
        />
    );
}

function DetailArticle({
    className = "",
    ...props
}: ComponentPropsWithoutRef<"article">) {
    return (
        <article
            className={cn(
                "flex w-full flex-col gap-1 p-3 md:border-[#AAA] lg:px-4",
                className,
            )}
            {...props}
        />
    );
}

export {
    CarouselContent,
    CarouselFrame,
    CarouselPagination,
    CarouselPaginationContainer,
    CarouselViewport,
    DetailArticle,
    DetailSectionContainer,
    GalleryContainer,
    ImageFrame,
    Next,
    Previous,
};
