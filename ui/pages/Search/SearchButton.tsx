"use client";

import { useState } from "react";
import { PureSmallArrow } from "@/ui/components/Icons";
import { Input } from "@/ui/components/Input";
import ButtonForm from "../../styles/Search/Search";
import { CloseButton, CloseRow, Inputs, SearchPanelContainer, MainButton } from "@/ui/features/SearchForm";

type SearchButtonProps = {
    labels: {
        summary: string;
        where: string;
        when: string;
        guests: string;
        search: string;
    };
};

function SearchButton({ labels }: SearchButtonProps) {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <>
            <MainButton
                setIsOpen={setIsOpen}
                isOpen={isOpen}>
                {labels.summary}
                <PureSmallArrow className={"fill-primary-200"} />
            </MainButton>
            <SearchPanelContainer isOpen={isOpen}
                className={"xl:flex-col"}>
                <CloseRow>
                    <CloseButton setIsOpen={setIsOpen} />
                </CloseRow>
                <Inputs>
                    {[labels.where, labels.when, labels.guests].map((label) => (
                        <Input key={label} placeholder={label} />
                    ))}
                </Inputs>
                <ButtonForm>
                    {labels.search}
                    </ButtonForm>
            </SearchPanelContainer>
        </>
    );
}
;

export default SearchButton