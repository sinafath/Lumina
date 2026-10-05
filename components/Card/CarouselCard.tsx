import { CarouselItem } from "@/components/ui/carousel";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type CarouselCardProps = {
    children: ReactNode;
    className?: string;
};

function CarouselCard({ children, className }: CarouselCardProps) {
    return (
        <CarouselItem
            as="article"
            className={cn(
                " lg:border lg:border-[#AAA]",
                className,
            )}
        >
            {children}
        </CarouselItem>
    );
}

export default CarouselCard;
