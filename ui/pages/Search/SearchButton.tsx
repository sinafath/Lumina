"use client";

import { useState } from "react";
import { PureSmallArrow } from "@/ui/components/Icons";
import { Input } from "@/ui/components/Input";
import ButtonForm from "../../styles/Search/Search";
import { CloseButton, CloseRow, Inputs, SearchPanelContainer, MainButton } from "@/ui/features/SearchForm";

function SearchButton() {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <>
            <MainButton
                setIsOpen={setIsOpen}
                isOpen={isOpen}>
                italy, 2 september, 2 guests
                <PureSmallArrow className={"fill-primary-200"} />
            </MainButton>
            <SearchPanelContainer isOpen={isOpen}
                className={"xl:flex-col"}>
                <CloseRow>
                    <CloseButton setIsOpen={setIsOpen} />
                </CloseRow>
                <Inputs>
                    {["Where", "When", "Guests"].map((label) => (
                        <Input key={label} placeholder={label} />
                    ))}
                </Inputs>
                <ButtonForm>
                    search
                    </ButtonForm>
            </SearchPanelContainer>
        </>
    );
}
;

export default SearchButton