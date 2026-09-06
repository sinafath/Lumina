import type { HTMLAttributes } from "react";

function CarouselPaginationContainer({ className = "", ...props }: HTMLAttributes<HTMLDivElement>) {
    return <div className={`flex w-full items-center lg:hidden justify-center ${className}`} {...props} />;
}

export default CarouselPaginationContainer;