"use client";
import type SetState from "@/lib/type";
import { createContext,  useContext, useState } from "react";

type CarouselContextValue = {
    current: number
    count: number
    setCurrent: SetState<number>
    setCount: SetState<number>
}


export const CarouselContext = createContext<CarouselContextValue | undefined>(undefined)

export function useCarouselContext() {
    const context = useContext(CarouselContext)

    if (!context) {
        throw new Error("useCarouselContext must be used within Carousel")
    }
    
    return context
}

function CarouselProvider({ children }: { children: React.ReactNode}) {
    const [current, setCurrent] = useState(0)
    const [count, setCount] = useState(0)
    return (
        <CarouselContext.Provider value={{ current, count, setCount, setCurrent }}>
            {children}
        </CarouselContext.Provider>
    )
}

export default CarouselProvider