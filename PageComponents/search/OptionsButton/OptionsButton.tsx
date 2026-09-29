
"use client";

import { useState } from "react";
import { PureSmallArrow } from "@/components/Icons";
import { Input, Inputs } from "@/components/Input";
import { SearchPanelContainer } from "../../Home/SearchPanel";
import { cn } from "@/lib/utils";
import { CloseButton, CloseRow } from "../searchButton/index";
import { H3 } from "@/components/Titltes";

function OptionsButton() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <button
                onClick={() => setIsOpen((open) => !open)}
                className={cn(isOpen ? "hidden" : "flex", `md:hidden  
                    cursor-pointer justify-between p-3 
                items-center border w-full border-[#AAA] bg-[#E8C670]
                 border-t-0 text-[#1A1A1A] text-lg`)}>
                more options
                <PureSmallArrow className={ "fill-[#1A1A1A]"} />
            </button>
            <SearchPanelContainer className={cn("border border-t-0 md:border-t  gap-0 py-3 bg-[#E8C670]",
                 isOpen ? "flex" : "hidden","md:flex  xl:w-full")}>
                <CloseRow className="justify-between mb-3 flex-row md:hidden"  >
                    <H3 className="text-[#1A1A1A]">
                        more options
                        </H3>
                    <CloseButton setIsOpen={setIsOpen} IconClassName="stroke-[#1A1A1A]"/>
                </CloseRow>
                <Inputs className="xl:flex-col">
                    {["price",
                     "experience type"].map((label) => (
                        <Input           
                          className={`border-[#4C4A4A] 
                             text-[#1A1A1A]
                             placeholder:text-[#333333]` }
                         key={label} placeholder={label} />
                    ))}
                </Inputs>
            </SearchPanelContainer>
        </>
    )
}

export default OptionsButton