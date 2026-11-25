import { CarouselCard } from "@/ui/components/Card";
import { cn } from "@/ui/lib/utils";
import { ComponentProps } from "react";

function Card({ className = "", ...props }: ComponentProps<typeof CarouselCard>) {
    return (
        <CarouselCard
            className={cn(`lg:mx-0.5 p-3 lg:ps-3 flex flex-col gap-3`, className)}
            {...props}
        />
    );
}

export default Card;