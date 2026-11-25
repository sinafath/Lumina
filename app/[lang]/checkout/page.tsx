import {
    CheckoutSidebar,
    CheckoutSummaryTable,
    CheckoutContinueCard,
    CarouselFrame,
    DetailArticle,
    DetailSectionContainer,
    GalleryContainer,
    ImageFrame,
    H2,
    Image,
    CheckoutExperience,
    CheckoutImageViewport,
    Section,
} from "@/ui/pages/Checkout";
import { getCurrentDictionary } from "@/ui/lib/i18n/dictionaries";

async function SearchPage() {
    const { dictionary: { common: { image3 }, experience: { title } } } 
    = await getCurrentDictionary();
    return (
        <CheckoutExperience>
            <CheckoutSidebar />
            <Section className="lg:gap-0  xl:col-span-2">
                <DetailSectionContainer>
                    <GalleryContainer borderBottom={false}>
                        <CarouselFrame>
                            <CheckoutImageViewport>
                                <ImageFrame>
                                    <Image
                                        src="/Image2.png"
                                        fill
                                        objectFit="cover"
                                        alt={image3}
                                    />
                                </ImageFrame>
                            </CheckoutImageViewport>
                        </CarouselFrame>
                    </GalleryContainer>
                    <DetailArticle gap={3}>
                        <H2>{title}</H2>
                        <CheckoutSummaryTable />
                    </DetailArticle>
                </DetailSectionContainer>
                <CheckoutContinueCard />
            </Section>
        </CheckoutExperience>
    );
}

export default SearchPage;
