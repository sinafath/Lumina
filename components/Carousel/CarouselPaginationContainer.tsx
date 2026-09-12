import { cn } from "cn";
import type { HTMLAttributes } from "react";

type CarouselPaginationContainerProps = HTMLAttributes<HTMLDivElement> & {
    className?: string;
};

function CarouselPaginationContainer({ className = "", ...props }
    : CarouselPaginationContainerProps) {
    return <div
        className={cn("flex w-full h-[2.125rem] items-center justify-center lg:hidden",
            className)} {...props} />;
}

function CarouselPaginationBordered({ className = "", ...props }
    : CarouselPaginationContainerProps) {
    return <CarouselPaginationContainer
        className={cn("border-x border-b border-[#AAA]", className)}
        {...props} />;
}

export { CarouselPaginationBordered }
export default CarouselPaginationContainer;