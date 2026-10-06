import { CarouselCard } from "@/ui/components/Card";
import { cn } from "@/lib/utils";
import type { ComponentProps } from "react";

function TimeLineCard({ className = "", ...props }: ComponentProps<typeof CarouselCard>) {
    return (
        <CarouselCard
            className={cn(`p-3 lg:ps-3   flex w-full 
                gap-2 xl:text-start xl:flex-row xl:gap-3
                 flex-col items-center justify-center text-center 
                 lg:border-e
                                  lg:border-s-0

                lg:basis-[calc(1/2*100%+.1rem)] `,className)}
            {...props}
        />
    );
}

export default TimeLineCard;