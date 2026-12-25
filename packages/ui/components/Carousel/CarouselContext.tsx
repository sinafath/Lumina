"use client";
import { Locale } from "@/shared/i18n/types";
import type SetState from "@/ui/lib/type";
import { CarouselApi } from "@/ui/components/Base/carousel";
import { createContext, useCallback, useContext, useState, useSyncExternalStore } from "react";

type CarouselContextValue = {
    current: number
    count: number
    setApi: SetState<CarouselApi | undefined>
    api: CarouselApi
    canScrollPrev: boolean
    canScrollNext: boolean
    setCanScrollPrev: SetState<boolean>
    setCanScrollNext: SetState<boolean>
    scrollPrev: () => void
    scrollNext: () => void   
    locale?:Locale
}


const CarouselContext = createContext<CarouselContextValue | undefined>(undefined)

function useCarouselContext() {

    const context = useContext(CarouselContext)

    if (!context) {
        throw new Error("useCarouselContext must be used within Carousel")
    }

    return context
}

function CarouselProvider({ children,locale }: { children: React.ReactNode,locale?:Locale }) {
    const [canScrollPrev, setCanScrollPrev] = useState(false)
    const [canScrollNext, setCanScrollNext] = useState(false)
    const [api, setApi] = useState<CarouselApi>()
     const scrollPrev = useCallback(() => {
        api?.scrollPrev()
      }, [api])
    
      const scrollNext = useCallback(() => {
        api?.scrollNext()
      }, [api])
    const subscribe = useCallback((onChange: () => void) => {
        if (!api) {
            return () => {}
        }

        api.on("select", onChange)
        api.on("reInit", onChange)

        return () => {
            api.off("select", onChange)
            api.off("reInit", onChange)
        }
    }, [api])
    const current = useSyncExternalStore(
        subscribe,
        () => api ? api.selectedScrollSnap() + 1 : 0,
        () => 0
    )
    const count = useSyncExternalStore(
        subscribe,
        () => api?.scrollSnapList().length ?? 0,
        () => 0
    )
    return (
        <CarouselContext.Provider 
        value={{ canScrollPrev, canScrollNext, setCanScrollPrev, setCanScrollNext, 
        current, count, setApi, api,scrollPrev,scrollNext,locale }}>
            {children}
        </CarouselContext.Provider>
    )
}

export { useCarouselContext, CarouselContext }
export default CarouselProvider