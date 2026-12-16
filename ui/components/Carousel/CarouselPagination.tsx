"use client";

import { cn } from "@/ui/lib/utils";
import { useDictionary } from "@/ui/lib/hooks/useDictionary";
import { useCarouselContext } from "./CarouselContext";

  function CarouselPagination({className}: {className?: string}) {
   const {count,current}= useCarouselContext()
   const { dictionary } = useDictionary()
    if (count === 0) {
        return <div className={cn(`flex justify-center gap-1 p-3`, className)}>{dictionary.common.noSlides}</div>
    }
    return (
        <div className={cn(`flex justify-center gap-1  p-3`,className)}>
            {Array.from({ length: count }, (_, i) => i).map((dot) => (
                <span
                    key={dot}
                    className={`h-2.5 w-2.5 rounded-full border ${
                        dot === current - 1 ? "bg-gray-400" : "border-gray-400"
                    }`}
                />
            ))}
        </div>
    );
}

export default CarouselPagination