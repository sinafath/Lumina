import { Input, Inputs } from "@/ui/components/Input";
import { SearchPanelContainerHome } from "@/ui/features/SearchForm/SearchPanelContainer";
import ArrowButton from "@/ui/components/Buttons";
import { DatePickerWithRange } from "@/ui/components/Date/RangeDatePicker";
import ComboboxMultiple from "@/ui/components/Combobox/Combobox";
import GuestInput from "@/ui/features/GuestInput/GuestInput";
import { getCurrentDictionary } from "@/ui/lib/i18n/dictionaries";
import { FormAction } from "@/ui/components/Form/FormAction";

export async function SearchPanel() {
    const {
        dictionary: {
            common: { search, where },
        },
    } = await getCurrentDictionary();

    return (
        <SearchPanelContainerHome>
            <FormAction >
                <Inputs>
                    {/* <ComboboxMultiple placeholder={where} />*/}
                    <ComboboxMultiple name={where} placeholder={where} />
                    <DatePickerWithRange />
                    <GuestInput theme="light" />
                    {/* <Input placeholder={search} /> */}
                </Inputs>
                <ArrowButton className="self-end">{search}</ArrowButton>
            </FormAction>
        </SearchPanelContainerHome>
    );
}

export default SearchPanel;
