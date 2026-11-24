import { Carousel, CarouselProviderServer, Next, Previous } from "@/ui/components/Carousel";
import { CarouselContent } from "@/ui/components/Base/carousel";
import {
    CardsFrame,
    FeatureSection,
} from "@/ui/features/TrustFeatures";
import Pagination from "../../features/Pagination/Pagination";
import type { ReactNode } from "react";

async function Timeline({ children }: { children: ReactNode }) {
    return (
        <FeatureSection>
            <CarouselProviderServer>     
            <Previous className="rounded-none  h-[stetch]"/>
                <CardsFrame className="border-solid">
                    <Carousel breakpoints={false} align={"start"}>
                        <CarouselContent className="lg:-ms-1">
                            {children}
                        </CarouselContent>
                    </Carousel>
                </CardsFrame>
                <Pagination />
                
            <Next className="rounded-none h-[stetch] "/>
            </CarouselProviderServer>
        </FeatureSection>
    );
}

export default Timeline;
