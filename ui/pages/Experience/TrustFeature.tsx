import { CarouselProviderServer } from "@/ui/components/Carousel";
import {
    CardsFrame,
    CarouselFrame,
    CarouselItems,
    FeatureSection,
} from "@/ui/features/TrustFeatures";
import Pagination from "../../features/Pagination/Pagination";
import type { ReactNode } from "react";

async function TrustFeature({ children }: { children: ReactNode }) {
    return (
        <FeatureSection>
            <CarouselProviderServer>
                <CardsFrame 
                className="border-solid">
                    <CarouselFrame >
                        <CarouselItems >
                            {children}
                        </CarouselItems>
                    </CarouselFrame>
                </CardsFrame>
                <Pagination />
            </CarouselProviderServer>
        </FeatureSection>
    );
}

export default TrustFeature;