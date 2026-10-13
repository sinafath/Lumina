import Image from "next/image";
import { DetailsRow } from "@/ui/components/Card";
import H2 from "@/ui/components/Titltes/H2";
import {
    CarouselFrame,
    DetailArticle,
    DetailSectionContainer,
    GalleryContainer,
    ImageFrame,
} from "@/ui/features/DetailSection";
import { LeftSideBarMain } from "@/ui/pages/Search";
import CheckoutSummaryTable from "@/ui/pages/Checkout/CheckoutSummaryTable";
import {
    CheckoutBookingButton,
    CheckoutExperience,
    CheckoutImageViewport,
    CheckoutSidebar,
    CheckoutSidebarPanel,
    CheckoutTotalLabel,
    CheckoutTotalLabelContainer,
    CheckoutTotalValue,
    CheckoutTotalValueContainer,
    CheckoutTotalWrapper,
} from "@/ui/styles/Checkout/Checkout";
import { CheckoutContinueCard } from "@/ui/pages/Checkout";

function SearchPage() {
    return (
        <CheckoutExperience>
            <CheckoutSidebar>
                <CheckoutSidebarPanel isOpen={true}>
                    <CheckoutTotalWrapper>
                        <DetailsRow>
                            <CheckoutTotalLabelContainer>
                                <CheckoutTotalLabel>Total:</CheckoutTotalLabel>
                            </CheckoutTotalLabelContainer>
                            <CheckoutTotalValueContainer>
                                <CheckoutTotalValue>€5,700</CheckoutTotalValue>
                            </CheckoutTotalValueContainer>
                        </DetailsRow>
                    </CheckoutTotalWrapper>
                    <CheckoutBookingButton fullWidth>
                        Book This Experience
                    </CheckoutBookingButton>
                </CheckoutSidebarPanel>
            </CheckoutSidebar>
            <LeftSideBarMain className="lg:gap-0">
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
            </LeftSideBarMain>
        </CheckoutExperience>
    );
}

export default SearchPage;
