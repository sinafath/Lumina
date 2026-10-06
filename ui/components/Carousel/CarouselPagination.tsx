"use client";

import { useCarouselContext } from "./CarouselContext";

  function CarouselPagination() {
   const {count,current}= useCarouselContext()
    return (
        <div className={`flex justify-center gap-1  p-3`}>
            {Array.from({ length: count }, (_, i) => i).map((dot) => (
                <span
                    key={dot}
                    className={`h-2.5 w-2.5 rounded-full border ${
                        dot === current - 1 ? "bg-[#AAA]" : "border-[#AAA]"
                    }`}
                />
            ))}
        </div>
    );
}

export default CarouselPagination