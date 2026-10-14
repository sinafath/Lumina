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
