
import { CarouselProviderServer} from "@/ui/components/Carousel";
import {
    CardsFrame,
    CarouselFrame,
    CarouselItems,
    CheckIcon,
    Description,
    FeatureCard,
    FeatureSection,
} from "@/ui/features/TrustFeatures";
import H3 from "@/ui/components/Titltes/H3";
import Pagination from "@/ui/features/Pagination/Pagination";
import { getCurrentDictionary } from "@/ui/lib/i18n/dictionaries";

const testimonials = [
    { },
    {   },
    { },
    { },
];


async function TrustFeature() {
        const { dictionary } = await getCurrentDictionary();
    
    return (
        <FeatureSection>
            <CarouselProviderServer>
                <CardsFrame>
                    <CarouselFrame>
                        <CarouselItems>
                            {testimonials.map(({},index) => (
                                <FeatureCard key={index}>
                                    <CheckIcon />
                                    <H3>{dictionary["home.flawless"]}</H3>
                                    <Description>{dictionary["home.flawlessDescription"]}</Description>
                                </FeatureCard>
                            ))}
                        </CarouselItems>
                    </CarouselFrame>
                </CardsFrame>
                <Pagination dashed/>
            </CarouselProviderServer>
        </FeatureSection>
    );
}



export default TrustFeature;