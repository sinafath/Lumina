"use client";

import { cn } from "@/ui/lib/utils";
import type { ComponentProps } from "react";
import { useCarouselContext } from "./CarouselContext";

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
            <svg className="w-6.25 h-7.5 rtl:-scale-x-100 " viewBox="0 0 25 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                <line x1="16.2468" y1="27.5592" x2="2.43401" y2="14.1724" className="stroke-white" />
                <line x1="16.5271" y1="0.347956" x2="3.14094" y2="14.1614" className="stroke-white" />
            </svg>
        </button>
    );
}

export default Previous;