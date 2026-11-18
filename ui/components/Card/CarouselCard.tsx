import { CarouselItem } from "@/ui/components/Base/carousel";
import { cn } from "@/ui/lib/utils";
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
                " lg:border lg:border-gray-400",
                className,
            )}
        >
            {children}
        </CarouselItem>
    );
}

export default CarouselCard;
