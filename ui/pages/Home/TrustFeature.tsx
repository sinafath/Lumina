import { CarouselProviderServer } from "@/ui/components/Carousel";
import {
    CardsFrame,
    CarouselFrame,
    CarouselItems,
    Description,
    FeatureCard,
    FeatureSection,
} from "@/ui/features/TrustFeatures";
import H3 from "@/ui/components/Titltes/H3";
import Pagination from "@/ui/features/Pagination/Pagination";
import { getCurrentDictionary } from "@/ui/lib/i18n/dictionaries";
import type {FC } from "react";
import { CheckIcon,HandWritingIcon,HeartIcon,KeyIcon } from "@/ui/components/Icons";


async function TrustFeature() {
    const { dictionary } = await getCurrentDictionary();
    type keyDictionary = keyof typeof dictionary
    type IconType = FC<any>;
    const featureKeys: ReadonlyArray<readonly [keyDictionary, keyDictionary, IconType]> = [
        ["home.features.flawless", "home.features.flawlessDescription", CheckIcon],
        ["home.features.exclusivity", "home.features.exclusivityDescription", KeyIcon],
        ["home.features.memories", "home.features.memoriesDescription", HeartIcon],
        ["home.features.curated", "home.features.curatedDescription", HandWritingIcon],
    ];
    const features = featureKeys.map(([titleKey, descKey, Icon]) => ({
        title: dictionary[titleKey],
        description: dictionary[descKey],
        Icon

    }));

    return (
        <FeatureSection>
            <CarouselProviderServer>
                <CardsFrame>
                    <CarouselFrame>
                        <CarouselItems>
                            {features.map(({ title, description, Icon }, index) => (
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