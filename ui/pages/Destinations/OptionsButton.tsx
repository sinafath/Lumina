
"use client";

import { useState } from "react";
import { PureSmallArrow } from "@/ui/components/Icons";
import { Input } from "@/ui/components/Input";
import { CloseButton, CloseRow, Inputs, MainButton, SearchPanelContainer, } from "@/ui/features/SearchForm";

type OptionsButtonProps = {
    labels: {
        moreOptions: string;
        price: string;
        experienceType: string;
    };
};

function OptionsButton() {

    return (
            <SearchPanelContainer isOpen={true} className={"py-3 bg-primary-200"}>
                    <Input
                        theme="dark" placeholder={"region"} />
            </SearchPanelContainer>
    )
}

export default OptionsButton