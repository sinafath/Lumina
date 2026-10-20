
"use client";

import { useState } from "react";
import { PureSmallArrow } from "@/ui/components/Icons";
import { Input  } from "@/ui/components/Input";
import { CloseButton, CloseRow ,Inputs,MainButton,SearchPanelContainer,} from "@/ui/features/SearchForm";

type OptionsButtonProps = {
    labels: {
        moreOptions: string;
        price: string;
        experienceType: string;
    };
};

function OptionsButton({ labels }: OptionsButtonProps) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <MainButton
                setIsOpen={setIsOpen}
                isOpen={isOpen}
                className={`border-gray-400 bg-primary-200
                  text-black `}>
                {labels.moreOptions}
                <PureSmallArrow className={ "fill-black"} />
            </MainButton>
            <SearchPanelContainer isOpen={isOpen} className={"py-3 bg-primary-200"}>
                <CloseRow className="justify-between mb-3 flex-row"  >
                    <h3 className="text-lg text-black md:text-xl">{labels.moreOptions}</h3>
                    <CloseButton setIsOpen={setIsOpen} IconClassName="stroke-black"/>
                </CloseRow>
                <Inputs>
                    {[labels.price, labels.experienceType].map((label) => (
                        <Input           
                          theme="dark"
                         key={label} placeholder={label} />
                    ))}
                </Inputs>
            </SearchPanelContainer>
        </>
    )
}

export default OptionsButton