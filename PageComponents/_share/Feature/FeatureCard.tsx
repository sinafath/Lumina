import { CarouselCard } from "@/components/Card";
import { cn } from "@/lib/utils";
import type { ComponentProps } from "react";

function FeatureCard({ className = "", ...props }: ComponentProps<typeof CarouselCard>) {
    return (
        <CarouselCard
            className={cn(`p-3 lg:ps-3 flex w-full min-h-35.25
                 flex-col items-center justify-center gap-2 text-center 
                lg:basis-[calc((100%-.75rem)/2)] `,className)}
            {...props}
        />
    );
}

export default FeatureCard;