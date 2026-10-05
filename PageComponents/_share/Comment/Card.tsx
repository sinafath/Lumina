import { CarouselCard } from "@/components/Card";
import { cn } from "@/lib/utils";
import { ComponentProps } from "react";

function Card({ className = "", ...props }: ComponentProps<typeof CarouselCard>) {
    return (
        <CarouselCard
            className={cn(` bg-linear-[246deg,rgba(26,26,26,0.20)1.49%,rgba(78,78,78,0.20)91.67%] 
                                lg:mx-0.5 p-3 lg:ps-3 flex flex-col gap-3`,className)}
            {...props}
        />
    );
}

export default Card;