import type { HTMLAttributes } from "react";

function CarouselDotsContainer({ className = "", ...props }: HTMLAttributes<HTMLDivElement>) {
    return <div className={`flex w-full items-center justify-center ${className}`} {...props} />;
}

export default CarouselDotsContainer;