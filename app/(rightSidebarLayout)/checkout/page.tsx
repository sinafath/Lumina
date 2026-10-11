import { LeftSideBar } from "@/ui/components/Layout";
import ExperienceContainer from "@/ui/pages/Experience/Layout/ExperienceContainer";
import Sidebar from "@/ui/pages/Experience/Layout/Sidebar";
import {
    LeftSideBarMain
} from "@/ui/pages/Search";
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
                <section className="flex w-full flex-col border border-[#AAA]">
                    <div className="relative flex w-full flex-col items-center justify-center gap-2.5 border-b border-[#AAA] p-3">
                        <div className="relative w-full">
                            <div className="w-full">
                                <div className="relative h-84.75 w-full lg:h-118.25">
                                    <Image
                                        src="/Image2.png"
                                        fill
                                        objectFit="cover"
                                        alt="image 3"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                    <article className="flex w-full flex-col gap-1 p-3 md:border-[#AAA] lg:px-4">
                        <Frame34 />
                    </article>
                </section>
            </LeftSideBarMain>
        </ExperienceContainer>
    );
}

export default SearchPage