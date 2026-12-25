"use client";

import { cn } from "@/ui/lib/utils";
import type { ComponentProps } from "react";
import { useCarouselContext } from "./CarouselContext";
import { ChevronRightIcon } from "@/ui/components/Icons";


function Next({ className, onClick, ...props }: ComponentProps<"button">) {
    const { scrollNext, canScrollNext } = useCarouselContext();

    return (
        <button
            {...props}
            onClick={(event) => {
                onClick?.(event);
                if (!event.defaultPrevented && canScrollNext) {
                    scrollNext();
                }
            }}
            disabled={!canScrollNext}
            className={cn(
                "hidden lg:flex items-center cursor-pointer justify-center rounded-[3.125rem] border border-gray-400  w-12.5 h-12.5",
                className,
                !canScrollNext && " opacity-0"
            )}
        >
            <ChevronRightIcon/>
        </button>
    );
}

export default Next;