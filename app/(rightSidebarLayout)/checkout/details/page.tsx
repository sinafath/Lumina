import { Input, Textarea } from "@/ui/components/Input";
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

function SearchPage() {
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
                                        alt="image 3"
                                    />
                                </ImageFrame>
                            </CheckoutImageViewport>
                        </CarouselFrame>
                    </GalleryContainer>
                    <DetailArticle gap={3}>
                        <H2>Guest Information</H2>
                        <form className="flex flex-col gap-5">
                            {["First Name *", "Last Name *","Phone Number *"].map((label) => (
                                <Input key={label} placeholder={label} />
                            ))}
                            <Textarea placeholder="Special Requests" />
                            <ArrowButton>Submit</ArrowButton>
                        </form>
                    </DetailArticle>
                </DetailSectionContainer>
            </SideBarMain>
        </CheckoutExperience>
    );
}

export default SearchPage;
