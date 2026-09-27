"use client";

import { useState } from "react";
import { PureSmallArrow } from "@/components/Icons/Arrows";
import { SearchPanel, } from "@/pageComponents/Home";
import { Input, Inputs } from "@/components/Input";
import ArrowButtonSmall from "@/components/Buttons/ArrowButtonSmall";
import { SearchPanelContainer } from "../Home/SearchPanel";
function CloseRow() {
    return (
        <div className="flex flex-col items-end w-full">

            <svg width="19" height="19" viewBox="0 0 19 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                <line x1="0.876014" y1="0.495201" x2="17.876" y2="17.4952" stroke="white" />
                <path d="M17.5225 0.348391L0.522461 17.8488" stroke="white" />
            </svg>
        </div>
    );
}

function SearchButton() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setIsOpen((open) => !open)}
                className="flex justify-between p-3 items-center border w-full border-[#AAA] bg-[#333] border-t-0 text-[#EBEBEA] text-lg ">
                italy, 2 september, 2 guests
                <PureSmallArrow className={{ path: "fill-[#E8C670]" }} />
            </button>
            <SearchPanelContainer className={isOpen ? "flex" : "hidden"}>
                <CloseRow />
                <Inputs>
                    {["Where", "When", "Guests"].map((label) => (
                        <Input key={label} placeholder={label} />
                    ))}
                </Inputs>
                <ArrowButtonSmall className="self-end">search</ArrowButtonSmall>
            </SearchPanelContainer>
        </>
    );
}
;

export default SearchButton