"use client";
import type SetState from "@/lib/type";
import { CarouselApi } from "@/ui/shadcn/carousel";
import { createContext, useCallback, useContext, useEffect, useState } from "react";

type CarouselContextValue = {
    current: number
    count: number
    setCurrent: SetState<number>
    setCount: SetState<number>
    setApi: SetState<CarouselApi | undefined>
    api: CarouselApi
    canScrollPrev: boolean
    canScrollNext: boolean
    setCanScrollPrev: SetState<boolean>
    setCanScrollNext: SetState<boolean>
    scrollPrev: () => void
    scrollNext: () => void   
}


const CarouselContext = createContext<CarouselContextValue | undefined>(undefined)

function useCarouselContext() {

    const context = useContext(CarouselContext)

    if (!context) {
        throw new Error("useCarouselContext must be used within Carousel")
    }

    return context
}

function CarouselProvider({ children }: { children: React.ReactNode }) {
    const [current, setCurrent] = useState(0)
    const [count, setCount] = useState(0)
    const [canScrollPrev, setCanScrollPrev] = useState(false)
    const [canScrollNext, setCanScrollNext] = useState(false)
    const [api, setApi] = useState<CarouselApi>()
     const scrollPrev = useCallback(() => {
        api?.scrollPrev()
      }, [api])
    
      const scrollNext = useCallback(() => {
        api?.scrollNext()
      }, [api])
    useEffect(() => {
        if (!api) {
            return
        }
        setCount(api.scrollSnapList().length)
        setCurrent(api.selectedScrollSnap() + 1)
        api.on("select", () => {
            setCurrent(api.selectedScrollSnap() + 1)
        })
        return () => api.destroy()
    }, [api])
    return (
        <CarouselContext.Provider 
        value={{ canScrollPrev, canScrollNext, setCanScrollPrev, setCanScrollNext, 
        current, count, setCount, setCurrent, setApi, api,scrollPrev,scrollNext }}>
            {children}
        </CarouselContext.Provider>
    )
}

export { useCarouselContext, CarouselContext }
export default CarouselProvider