import {
    CarouselFrame,
    DetailArticle,
    DetailSectionContainer,
    GalleryContainer,
    ImageFrame,
    H2,
    Image,
    CheckoutExperience,
    CheckoutImageViewport, SideBarMain
} from "@/ui/pages/Checkout";
import SidebarDetails from "@/ui/pages/Checkout/SidebarDetails";
import { ArrowButton } from "@/ui/styles/Home/Hero";
import { getCurrentDictionary } from "@/ui/lib/i18n/dictionaries";

async function SearchPage() {
    const { dictionary } = await getCurrentDictionary();
    return (
        <CheckoutExperience>
            <SidebarDetails />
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
                        <H2>{dictionary["checkout.paymentMethod"]}</H2>
                        <ArrowButton>{dictionary["common.submit"]}</ArrowButton>
                    </DetailArticle>
                </DetailSectionContainer>
            </SideBarMain>
        </CheckoutExperience>
    );
}

export default SearchPage;
