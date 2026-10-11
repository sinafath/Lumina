import { LeftSideBar } from "@/ui/components/Layout";
import ExperienceContainer from "@/ui/pages/Experience/ExperienceContainer";
import Sidebar from "@/ui/pages/Experience/Sidebar";
import {
    LeftSideBarMain
} from "@/ui/pages/Search";
import { CarouselFrame, DetailArticle, DetailSectionContainer, GalleryContainer, ImageFrame } from "@/ui/features/DetailSection";
import Image from "next/image";

function Frame34() {
    return (
        <div className="flex flex-col items-start gap-2 ">
            <div className="flex flex-col items-start gap-2 w-full">
                <div className="flex pb-2 items-start border-b border-b-[#898989] w-full">
                    <div className="flex items-center w-full overflow-hidden">
                        <p className="text-[#EBEBEA] w-fit">Location:</p>
                    </div>
                    <div className="flex items-center w-full overflow-hidden">
                        <p className="text-[#D5D5D5] w-fit">Chianti, Tuscany, Italy</p>
                    </div>
                </div>
                <div className="flex pb-2 items-start border-b border-b-[#898989] w-full">
                    <div className="flex items-center w-full overflow-hidden">
                        <p className="text-[#EBEBEA] w-fit">Selected date:</p>
                    </div>
                    <div className="flex items-center w-full overflow-hidden">
                        <p className="text-[#D5D5D5] w-fit">18 October 2026</p>
                    </div>
                </div>
                <div className="flex pb-2 items-start border-b border-b-[#898989] w-full">
                    <div className="flex items-start w-full overflow-hidden">
                        <p className="text-[#EBEBEA] w-fit">Duration:</p>
                    </div>
                    <div className="flex items-center w-full overflow-hidden">
                        <p className="text-[#D5D5D5] w-fit">4 hours</p>
                    </div>
                </div>
                <div className="flex pb-2 items-start border-b border-b-[#898989] w-full">
                    <div className="flex items-center w-full overflow-hidden">
                        <p className="text-[#EBEBEA] w-full">Number of guests::</p>
                    </div>
                    <div className="flex justify-center items-start w-full overflow-hidden">
                        <p className="text-[#D5D5D5] w-full">2</p>
                    </div>
                </div>
                <div className="flex pb-2 items-start border-b border-b-[#898989] w-full">
                    <div className="flex items-center w-full overflow-hidden">
                        <p className="text-[#EBEBEA] w-fit">Price per person:</p>
                    </div>
                    <div className="flex items-center w-full overflow-hidden">
                        <p className="text-[#D5D5D5] w-fit">€2,850</p>
                    </div>
                </div>
                <div className="flex pb-2 items-start border-b border-b-[#898989] w-full">
                    <div className="flex items-center w-full overflow-hidden">
                        <p className="text-[#EBEBEA] w-fit">
                            Subtotal:
                        </p>
                    </div>
                    <div className="flex items-center w-full overflow-hidden">
                        <p className="text-[#D5D5D5] w-fit">€5,700</p>
                    </div>
                </div>
                <div className="flex pb-2 items-start border-b border-b-[#898989] w-full">
                    <div className="flex items-center w-full overflow-hidden">
                        <p className="text-[#EBEBEA] w-fit">Subtotal:</p>
                    </div>
                    <div className="flex items-center w-full overflow-hidden">
                        <p className="text-[#D5D5D5] w-fit">€5,700</p>
                    </div>
                </div><div className="flex items-start w-full">
                    <div className="flex items-center w-full overflow-hidden">
                        <p className="text-[#EBEBEA] w-fit">Taxes:</p>
                    </div>
                    <div className="flex items-center w-full overflow-hidden">
                        <p className="text-[#D5D5D5] w-fit">Included</p>
                    </div>
                </div>
            </div></div>
    );
}
;


function SearchPage() {
    return (
        <ExperienceContainer className=" xl:flex-row-reverse mb-5">
            <LeftSideBar className="  md:mt-0">
                <Sidebar />
            </LeftSideBar>
            <LeftSideBarMain className="md:grid md:grid-cols-2">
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
                        <Frame34 />
                    </DetailArticle>
                </DetailSectionContainer>
            </LeftSideBarMain>
        </ExperienceContainer>
    );
}

export default SearchPage