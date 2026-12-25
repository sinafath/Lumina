import { CarouselProviderServer } from "@/ui/components/Carousel";
import {
    CardsFrame,
    CarouselFrame,
    CarouselItems,
    Description,
    FeatureCard,
    FeatureSection,
} from "@/web/ui/features/TrustFeatures";
import H3 from "@/ui/components/Titles/H3";
import Pagination from "@/web/ui/features/Pagination/Pagination";
import { getCurrentDictionary } from "@/shared/i18n/dictionaries";
import { CheckIcon, HandWritingIcon, HeartIcon, KeyIcon } from "@/ui/components/Icons";

async function TrustFeature() {
    const {
        dictionary: {
            home: {
                features: {
                    flawless,
                    flawlessDescription,
                    exclusivity,
                    exclusivityDescription,
                    memories,
                    memoriesDescription,
                    curated,
                    curatedDescription,
                },
            },
        },
    } = await getCurrentDictionary();

    const features = [
        {
            title: flawless,
            description: flawlessDescription,
            Icon: CheckIcon,
        },
        {
            title: exclusivity,
            description: exclusivityDescription,
            Icon: KeyIcon,
        },
        {
            title: memories,
            description: memoriesDescription,
            Icon: HeartIcon,
        },
        {
            title: curated,
            description: curatedDescription,
            Icon: HandWritingIcon,
        },
    ];

    return (
        <FeatureSection>
            <CarouselProviderServer>
                <CardsFrame>
                    <CarouselFrame>
                        <CarouselItems>
                            {features.map(({ title, description, Icon }) => (
                                <FeatureCard key={title}>
                                    <Icon />
                                    <H3>{title}</H3>
                                    <Description>{description}</Description>
                                </FeatureCard>
                            ))}
                        </CarouselItems>
                    </CarouselFrame>
                </CardsFrame>
                <Pagination dashed />
            </CarouselProviderServer>
        </FeatureSection>
    );
}

export default TrustFeature;
