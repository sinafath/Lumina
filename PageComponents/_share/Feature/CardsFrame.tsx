import { Cards } from "@/components/Card";
import type { ComponentProps } from "react";

function CardsFrame({ className = "", ...props }: ComponentProps<typeof Cards>) {
    return (
        <Cards
            className={`w-full min-h-35.25 lg:h-[stretch] border-dashed ps-3 lg:ps-0 ${className}`}
            {...props}
        />
    );
}

export default CardsFrame;