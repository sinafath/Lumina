import { Input, Inputs } from "@/ui/components/Form";
import { SearchPanelContainerHome } from "@/ui/features/SearchForm/SearchPanelContainer";
import ArrowButton from "@/ui/components/Buttons";
import { getCurrentDictionary } from "@/ui/lib/i18n/dictionaries";
import { SelectGroups } from "@/ui/components/Form/Select";
import { ComboboxMultiple } from "@/ui/components/Form/Combobox";
import { DatePickerWithRange } from "@/ui/components/Date/RangeDatePicker";

export async function SearchPanel() {
    const { dictionary } = await getCurrentDictionary();
    return (
        <SearchPanelContainerHome>
            <Inputs>
                <ComboboxMultiple placeholder={dictionary["common.where"]} />
                <DatePickerWithRange/>
                <Input placeholder={dictionary["common.guests"]} />
            </Inputs>
            <ArrowButton className="self-end">{dictionary["common.search"]}</ArrowButton>
        </SearchPanelContainerHome>
    );
}

export default SearchPanel