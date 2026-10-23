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
    CheckoutImageViewport,SideBarMain
} from "@/ui/pages/Checkout";
import { getCurrentDictionary } from "@/ui/lib/i18n/dictionaries";

async function SearchPage() {
    const { dictionary } = await getCurrentDictionary();
    return (
        <CheckoutExperience>
            <CheckoutSidebar />
            <SideBarMain className="lg:gap-0">
                <DetailSectionContainer>
                    <GalleryContainer borderBottom={false} >
                        <CarouselFrame>
                            <CheckoutImageViewport>
                                <ImageFrame>
                                    <Image
                                        src="/Image2.png"
                                        fill
                                        objectFit="cover"
                                        alt={dictionary["common.image3"]}
                                    />
                                </ImageFrame>
                            </CheckoutImageViewport>
                        </CarouselFrame>
                    </GalleryContainer>
                    <DetailArticle gap={3}>
                        <H2>{dictionary["experience.title"]}</H2>
                        <CheckoutSummaryTable />
                    </DetailArticle>
                </DetailSectionContainer>
                <CheckoutContinueCard />
            </SideBarMain>
        </CheckoutExperience>
    );
}

export default SearchPage;
