import { Carousel, CarouselProviderServer, Next, Previous } from "@/ui/components/Carousel";
import { CarouselContent } from "@/ui/components/Base/carousel";
import {
    CardsFrame,
    FeatureSection,
} from "@/web/ui/features/TrustFeatures";
import Pagination from "@/web/ui/features/Pagination/Pagination";
import type { ReactNode } from "react";

type TimelineProps = {
  children: ReactNode;
  timelineCount: number;
}
async function Timeline({
  children,
  timelineCount,
}: TimelineProps) {
    return (
        <FeatureSection>
            <CarouselProviderServer>     
            <Previous className={timelineCount <= 2 ? "lg:hidden border-s" :"rounded-none h-[stetch]"}/>
                <CardsFrame className="border-solid">
                    <Carousel  breakpoints={timelineCount <= 2 ? true :false} align={"start"}>
                        <CarouselContent className={timelineCount <= 2 ? "ms-0":"lg:-ms-1"}>
                            {children}
                        </CarouselContent>
                    </Carousel>
                </CardsFrame>
                <Pagination />
            <Next className={timelineCount <= 2 ? "lg:hidden border-e" :"rounded-none h-[stetch] "}/>
            </CarouselProviderServer>
        </FeatureSection>
    );
}

export default Timeline;
