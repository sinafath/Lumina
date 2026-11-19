"use client";

import { PureSmallArrow } from "@/ui/components/Icons";
import ButtonForm from "../../styles/Search/Search";
import { CloseButton, CloseRow, Inputs, FormSearchContainer, MainButton, ToggleProvider } from "@/ui/features/SearchForm";
import  DatePickerRange  from "@/ui/components/Date/RangeDatePicker";
import GuestInput from "@/ui/features/GuestInput/GuestInput";
import CityCombobox from "@/ui/features/CityCombobox/CityCombobox";
import { useDictionary } from "@/ui/lib/hooks/useDictionary";


function SearchButton() {
    const {
        dictionary: {
            experience: { searchSummary },
            common: { where, when, search, },
        },
    } = useDictionary();
    return (
        <ToggleProvider>
            <MainButton>
                {searchSummary}
                <PureSmallArrow className={"fill-primary-200"} />
            </MainButton>
            <FormSearchContainer className={"xl:flex-col"}>
                <CloseRow>
                    <CloseButton />
                </CloseRow>
                <Inputs>
                    <CityCombobox name="where" placeholder={where} />
                    <DatePickerRange placeholder={when} />
                    <GuestInput theme="light" />
                </Inputs>
                <ButtonForm>{search}</ButtonForm>
            </FormSearchContainer>
        </ToggleProvider>
    );
}

export default SearchButton;