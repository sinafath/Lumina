import { CarouselCard } from "@/ui/components/Card";
import { cn } from "@/ui/lib/utils";
import { ComponentProps } from "react";

function Card({ className = "", ...props }: ComponentProps<typeof CarouselCard>) {
    return (
        <CarouselCard
            className={cn(`lg:mx-0 p-3 lg:border-b-0 lg:ps-3 flex lg:border-s-0 flex-col gap-3`, className)}
            {...props}
        />
    );
}

export default Card;