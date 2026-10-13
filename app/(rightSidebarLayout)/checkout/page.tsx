import Image from "next/image";
import H2 from "@/ui/components/Titltes/H2";
import {
    CarouselFrame,
    DetailArticle,
    DetailSectionContainer,
    GalleryContainer,
    ImageFrame,
} from "@/ui/features/DetailSection";
import {
    CheckoutSidebar,
    CheckoutSummaryTable,
    CheckoutContinueCard,
} from "@/ui/pages/Checkout";
import {
    CheckoutExperience,
    CheckoutImageViewport,
} from "@/ui/styles/Checkout/Checkout";
import SideBarMain from "@/ui/components/Layout/Main/SideBarMain";

function SearchPage() {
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
                                        alt="image 3"
                                    />
                                </ImageFrame>
                            </CheckoutImageViewport>
                        </CarouselFrame>
                    </GalleryContainer>
                    <DetailArticle gap={3}>
                        <H2>Private Sunset Yacht</H2>
                        <CheckoutSummaryTable />
                    </DetailArticle>
                </DetailSectionContainer>
                <CheckoutContinueCard />
            </SideBarMain>
        </CheckoutExperience>
    );
}

export default SearchPage;
