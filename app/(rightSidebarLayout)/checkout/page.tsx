import { LeftSideBar } from "@/ui/components/Layout";
import ExperienceContainer from "@/ui/pages/Experience/ExperienceContainer";
import Sidebar from "@/ui/pages/Experience/Sidebar";
import {
    LeftSideBarMain
} from "@/ui/pages/Search";
import { CarouselFrame, DetailArticle, DetailSectionContainer, GalleryContainer, ImageFrame } from "@/ui/features/DetailSection";
import Image from "next/image";
import CheckoutSummaryTable from "@/ui/pages/Checkout/CheckoutSummaryTable";
import H2 from "@/ui/components/Titltes/H2";
import SearchPanelContainer from "@/ui/features/SearchForm/SearchPanelContainer";
import { DetailsRow } from "@/ui/components/Card";
import ButtonForm from "@/ui/styles/SearchButton";
import ArrowButton from "@/ui/components/Buttons/ArrowButton";

function SearchPage() {
    return (
        <ExperienceContainer className=" xl:flex-row-reverse mb-5 pt-4">
            <LeftSideBar className="  md:mt-0">
                <SearchPanelContainer isOpen={true}
                    className={"xl:flex-col border-t gap-4  bg-transparent xl:gap-5 lg:flex-col"}>
                    <div className="flex flex-col">
                        <DetailsRow>
                            <div className="flex items-center w-fit overflow-hidden">
                                <p className="text-[#EBEBEA] font-googleSans text-2xl w-fit">Total:</p>
                            </div>
                            <div className="text-nowrap flex justify-center items-center w-fit overflow-hidden">
                                <p className="text-[#D5D5D5] text-base w-fit">€5,700</p>
                            </div>
                        </DetailsRow>
                    </div>
                    <ArrowButton fullWidth>
                        Book This Experience
                    </ArrowButton>
                </SearchPanelContainer>
            </LeftSideBar>
            <LeftSideBarMain >
                <DetailSectionContainer >
                    <GalleryContainer borderBottom={false} >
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
                    <DetailArticle gap={3}>
                        <H2>
                            Private Sunset Yacht </H2>
                        <CheckoutSummaryTable />
                    </DetailArticle>
                </DetailSectionContainer>
            </LeftSideBarMain>
        </ExperienceContainer>
    );
}

export default SearchPage