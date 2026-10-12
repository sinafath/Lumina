import { LeftSideBar } from "@/ui/components/Layout";
import ExperienceContainer from "@/ui/pages/Experience/ExperienceContainer";
import Sidebar from "@/ui/pages/Experience/Sidebar";
import {
    LeftSideBarMain
} from "@/ui/pages/Search";
import { CarouselFrame, DetailArticle, DetailSectionContainer, GalleryContainer, ImageFrame } from "@/ui/features/DetailSection";
import Image from "next/image";
const summaryRows = [
    { label: "Location:", value: "Chianti, Tuscany, Italy" },
    { label: "Selected date:", value: "18 October 2026" },
    { label: "Duration:", value: "4 hours" },
    { label: "Number of guests::", value: "2", },
    { label: "Price per person:", value: "€2,850" },
    { label: "Subtotal:", value: "€5,700" },
    { label: "Subtotal:", value: "€5,700" },
    { label: "Taxes:", value: "Included" },
];

function Table() {
    return (
        <table className="flex flex-col items-start gap-2 ">
            <tbody className="flex flex-col items-start gap-2 w-full">
                {summaryRows.map((row, index) => (
                    <tr
                        key={`${row.label}-${index}`}
                        className={"flex pb-2 items-start border-b border-b-[#898989] w-full"}
                    >
                        <td className={`flex   w-full overflow-hidden`}>
                            <p className={`text-[#EBEBEA] w-fit`}>
                                {row.label}
                            </p>
                        </td>
                        <td className={`flex w-full overflow-hidden`}>
                            <p className={`text-[#D5D5D5]`}>
                                {row.value}
                            </p>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}


function SearchPage() {
    return (
        <ExperienceContainer className=" xl:flex-row-reverse mb-5">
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
                        <Table />
                    </DetailArticle>
                </DetailSectionContainer>
            </LeftSideBarMain>
        </ExperienceContainer>
    );
}

export default SearchPage