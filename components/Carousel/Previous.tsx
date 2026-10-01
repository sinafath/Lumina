"use client";

import type { ComponentProps } from "react";
import { useCarouselContext } from "./CarouselContext";

function Previous(props: ComponentProps<"button">) {
      const { scrollPrev, canScrollPrev } = useCarouselContext()
    
    return (
        <button onClick={()=> scrollPrev()} {...props} className=" hidden lg:flex   items-center justify-center rounded-[3.125rem] border border-[#AAA] bg-[#1A1A1A] w-12.5 h-12.5">
             <svg className="w-6.25 h-7.5" viewBox="0 0 25 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                <line x1="16.2468" y1="27.5592" x2="2.43401" y2="14.1724" className="stroke-white" />
                <line x1="16.5271" y1="0.347956" x2="3.14094" y2="14.1614" className="stroke-white" />
            </svg>
        </button>)

}

export default Previous;