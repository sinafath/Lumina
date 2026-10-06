import { Cards } from "@/ui/components/Card";
import { cn } from "@/lib/utils";
import type { ComponentProps } from "react";

function CardsFrame({ className = "", ...props }: ComponentProps<typeof Cards>) {
    return (
        <Cards
            className={cn("w-full lg:h-[stretch] border-dashed ps-3 lg:ps-0", className)}
            {...props}
        />
    );
}

export default CardsFrame;