"use client";
import type SetState from "@/lib/type";
import { createContext, useContext, useEffect, useState } from "react";
import { CarouselApi } from "../ui/carousel";

type CarouselContextValue = {
    current: number
    count: number
    setCurrent: SetState<number>
    setCount: SetState<number>
    setApi: SetState<CarouselApi | undefined>
    api: CarouselApi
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
    const [api, setApi] = useState<CarouselApi>()
    useEffect(() => {
        if (!api) {
            return
        }
        setCount(api.scrollSnapList().length)
        setCurrent(api.selectedScrollSnap() + 1)
        api.on("select", () => {
            setCurrent(api.selectedScrollSnap() + 1)
        })
    }, [api])
    return (
        <CarouselContext.Provider value={{ current, count, setCount, setCurrent, setApi,api }}>
            {children}
        </CarouselContext.Provider>
    )
}

export { useCarouselContext ,CarouselContext}
export default CarouselProvider