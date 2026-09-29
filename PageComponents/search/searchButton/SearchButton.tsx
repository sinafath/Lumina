"use client";

import { useState } from "react";
import { PureSmallArrow } from "@/components/Icons";
import { Input, Inputs } from "@/components/Input";
import ArrowButtonSmall from "@/components/Buttons/ArrowButtonSmall";
import { SearchPanelContainer } from "../../Home/SearchPanel";
import { cn } from "@/lib/utils";
import { CloseButton, CloseRow } from ".";

function SearchButton() {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <>
            <button
                onClick={() => setIsOpen((open) => !open)}
                className={cn(isOpen ?"hidden" :"flex",
                `md:hidden cursor-pointer justify-between
                 p-3 items-center border w-full
                 border-[#AAA] bg-[#333]
                  border-t-0 text-[#EBEBEA] text-lg `)}>
                italy, 2 september, 2 guests
                <PureSmallArrow className={ "fill-[#E8C670]" } />
            </button>
            <SearchPanelContainer 
            className={cn("border border-t-0 md:border-t gap-0", isOpen ? "flex" : "hidden",
            "md:flex xl:w-full  xl:flex-col ")}>
                <CloseRow className="md:hidden" >
                    <CloseButton setIsOpen={setIsOpen} />
                </CloseRow>
                <Inputs className="xl:flex-col">
                    {["Where", "When", "Guests"].map((label) => (
                        <Input key={label} placeholder={label} />
                    ))}
                </Inputs>
                <ArrowButtonSmall className="self-end xl:self-start mt-3">search</ArrowButtonSmall>
            </SearchPanelContainer>
        </>
    );
}
;

export default SearchButton