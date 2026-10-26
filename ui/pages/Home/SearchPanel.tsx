import { Input, Inputs } from "@/ui/components/Input";
import { SearchPanelContainerHome } from "@/ui/features/SearchForm/SearchPanelContainer";
import ArrowButton from "@/ui/components/Buttons";
import { getCurrentDictionary } from "@/ui/lib/i18n/dictionaries";
import { DatePickerWithRange } from "@/ui/components/Date/RangeDatePicker";
import { SelectDemo } from "@/ui/components/Select/Select";
import  ComboboxMultiple  from "@/ui/components/Combobox/Combobox";
import {GuestInput} from "@/ui/features/GuestInput/GuestInput";

export async function SearchPanel() {
    const { dictionary } = await getCurrentDictionary();
    return (
        <SearchPanelContainerHome>
            <Inputs>
                {/* <ComboboxMultiple placeholder={dictionary["common.where"]} />
                <DatePickerWithRange/> */}
                <ComboboxMultiple  placeholder={dictionary["common.where"]}/>
                <DatePickerWithRange/>
                <GuestInput placeholder={dictionary["common.guests"]} />
                {/* <Input placeholder={dictionary["common.guests"]} /> */}
            </Inputs>
            <ArrowButton className="self-end">{dictionary["common.search"]}</ArrowButton>
        </SearchPanelContainerHome>
    );
}

export default SearchPanel