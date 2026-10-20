import { cn } from "cn";
import type { HTMLAttributes } from "react";

type CarouselPaginationContainerProps = HTMLAttributes<HTMLDivElement> & {
    className?: string;
    bordered?: boolean
};

function CarouselPaginationContainer({ bordered = false, className = "", ...props }
    : CarouselPaginationContainerProps) {
    return <div
        className={cn(bordered && "border-x border-b border-gray-400",
            "flex w-full h-8.5 items-center justify-center lg:hidden",
            className)} {...props} />;
}

export default CarouselPaginationContainer;