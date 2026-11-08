"use client";

import { useState } from "react";
import { PureSmallArrow } from "@/ui/components/Icons";
import { Input } from "@/ui/components/Input";
import ButtonForm from "../../styles/Search/Search";
import { CloseButton, CloseRow, Inputs, SearchPanelContainer, MainButton } from "@/ui/features/SearchForm";



function SearchButton() {
    return (
            <SearchPanelContainer isOpen={true}
                className={"xl:flex-col"}>
                        <Input placeholder={"Where would you like to go?"} />
            </SearchPanelContainer>
    );
}
;

export default SearchButton