"use client";

import { cn } from "@/ui/lib/utils";
import type { ComponentProps } from "react";
import { useCarouselContext } from "./CarouselContext";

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
            <svg className="w-6.25 h-7.5 rtl:-scale-x-100" viewBox="0 0 25 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                <line x1="7.95595" y1="2.4222" x2="21.7687" y2="15.809" className="stroke-white" />
                <line x1="7.67567" y1="29.6335" x2="21.0618" y2="15.8201" className="stroke-white" />
            </svg>
        </button>
    );
}

export default Next;