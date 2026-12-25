"use server"

import { getCurrentLocale } from "@/shared/i18n/dictionaries"
import CarouselProvider from "./CarouselContext"

async function CarouselProviderServer({ children }: { children: React.ReactNode }) {
    const  currentLocale  =await getCurrentLocale()
    return (
        <CarouselProvider locale={currentLocale}>
            {children}
        </CarouselProvider>
    )
}

export default CarouselProviderServer