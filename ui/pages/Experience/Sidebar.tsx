"use client";
import { Input } from "@/ui/components/Input";
import { Inputs, SearchPanelContainer } from "@/ui/features/SearchForm"
import { H2 } from "@/ui/components/Titltes";
import ButtonForm from "../../styles/Search/Search";
import { DetailsRow, Rating } from "@/ui/components/Card";
import ParagraphGray from "@/ui/components/Paragraphs/ParagraphGray";
import ArrowButton from "@/ui/components/Buttons/ArrowButton";

function SideBar() {
    return (
        <SearchPanelContainer isOpen={true}
            className={"xl:flex-col border-t gap-4  bg-transparent xl:gap-5 lg:flex-col"}>
                <div className="flex flex-col gap-1">
            <H2 >Private Sunset Yacht</H2>
            <DetailsRow>
                <Rating>★ 4.98 (33)</Rating>
                <ParagraphGray>From €2,850</ParagraphGray>
            </DetailsRow>
            </div>
            <Inputs>
                {["When", "Guests"].map((label) => (
                    <Input key={label} placeholder={label} name={label} />
                ))}
            </Inputs>
            <ArrowButton className="self-end xl:self-start xl:w-full lg:self-start mt-0 ">
                Book This Experience
            </ArrowButton>
        </SearchPanelContainer>
    );
}
;

export default SideBar