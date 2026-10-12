import { LeftSideBar } from "@/ui/components/Layout";
import ExperienceContainer from "@/ui/pages/Experience/ExperienceContainer";
import Sidebar from "@/ui/pages/Experience/Sidebar";
import {
    LeftSideBarMain
} from "@/ui/pages/Search";
import { CarouselFrame, DetailArticle, DetailSectionContainer, GalleryContainer, ImageFrame } from "@/ui/features/DetailSection";
import Image from "next/image";
import CheckoutSummaryTable from "@/ui/pages/Checkout/CheckoutSummaryTable";

function SearchPage() {
    return (
        <ExperienceContainer className=" xl:flex-row-reverse mb-5 pt-4">
            <LeftSideBar className="  md:mt-0">
                <Sidebar />
            </LeftSideBar>
            <LeftSideBarMain >
                <DetailSectionContainer >
                    <GalleryContainer>
                        <CarouselFrame>
                            <div className="w-full">
                                <ImageFrame >
                                    <Image
                                        src="/Image2.png"
                                        fill
                                        objectFit="cover"
                                        alt="image 3"
                                    />
                                </ImageFrame>
                            </div>
                        </CarouselFrame>
                    </GalleryContainer>
                    <DetailArticle>
                        <CheckoutSummaryTable />
                    </DetailArticle>
                </DetailSectionContainer>
            </LeftSideBarMain>
        </ExperienceContainer>
    );
}

export default SearchPage