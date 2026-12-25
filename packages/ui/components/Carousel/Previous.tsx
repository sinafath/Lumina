"use client";

import { cn } from "@/ui/lib/utils";
import type { ComponentProps } from "react";
import { useCarouselContext } from "./CarouselContext";
import { ChevronLeftIcon } from "@/ui/components/Icons";

function Previous({ className, onClick, ...props }: ComponentProps<"button">) {
    const { scrollPrev, canScrollPrev } = useCarouselContext();

    return (
        <button
            {...props}
            onClick={(event) => {
                onClick?.(event);

                if (!event.defaultPrevented && canScrollPrev) {
                    scrollPrev();
                }
            }}
            disabled={!canScrollPrev}
            className={cn(
                "hidden lg:flex items-center cursor-pointer justify-center rounded-[3.125rem] border border-gray-400 w-12.5 h-12.5",
                className,
                !canScrollPrev && " opacity-0"
            )}
        >
            <ChevronLeftIcon/>
        </button>
    )
}

export default Previous;