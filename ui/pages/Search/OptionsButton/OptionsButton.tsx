
"use client";

import { useState } from "react";
import { PureSmallArrow } from "@/ui/components/Icons";
import { Input  } from "@/ui/components/Input";
import { CloseButton, CloseRow ,Inputs,MainButton,SearchPanelContainer,} from "@/ui/pages/_share/Form";
import { H3 } from "@/ui/components/Titltes";

function OptionsButton() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <MainButton
                setIsOpen={setIsOpen}
                isOpen={isOpen}
                className={`border-[#AAA] bg-[#E8C670]
                  text-[#1A1A1A] `}>
                more options
                <PureSmallArrow className={ "fill-[#1A1A1A]"} />
            </MainButton>
            <SearchPanelContainer isOpen={isOpen} className={"py-3 bg-[#E8C670]"}>
                <CloseRow className="justify-between mb-3 flex-row"  >
                    <H3 className="text-[#1A1A1A]">
                        more options
                        </H3>
                    <CloseButton setIsOpen={setIsOpen} IconClassName="stroke-[#1A1A1A]"/>
                </CloseRow>
                <Inputs>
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