import { PureSmallArrow } from "@/ui/components/Icons";
import { Input } from "@/ui/components/Input";
import ButtonForm from "../../styles/Search/Search";
import { CloseButton, CloseRow, Inputs, FormSearchContainer, MainButton, ToggleProvider } from "@/ui/features/SearchForm";
import { getCurrentDictionary } from "@/ui/lib/i18n/dictionaries";
import ComboboxMultiple from "@/ui/components/Combobox/Combobox";
import { DatePickerWithRange } from "@/ui/components/Date/RangeDatePicker";
import GuestInput from "@/ui/features/GuestInput/GuestInput";


async function SearchButton() {
    const {
        dictionary: {
            experience: { searchSummary },
            common: { where, when, search, },
        },
    } = await getCurrentDictionary();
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
                    <ComboboxMultiple name="where" placeholder={where} />
                    <DatePickerWithRange placeholder={when}/>
                    <GuestInput theme="light" />
                </Inputs>
                <ButtonForm>{search}</ButtonForm>
            </FormSearchContainer>
        </ToggleProvider>
    );
}

export default SearchButton;