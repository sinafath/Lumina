import { Inputs } from "@/ui/components/Input";
import { FormUrl } from "@/ui/features/SearchForm/FormUrl";
import  { Button } from "@/ui/components/Buttons";
import { DatePickerWithRange } from "@/ui/components/Date/RangeDatePicker";
import GuestInput from "@/ui/features/GuestInput/GuestInput";
import { getCurrentDictionary } from "@/ui/lib/i18n/dictionaries";
import CityCombobox from "@/ui/features/CityCombobox/CityCombobox";

export async function FormSearch() {
    const {
        dictionary: {
            common: { search, where,when },
        },
    } = await getCurrentDictionary();
    return (
        <FormUrl >
            <Inputs className="lg:grid lg:grid-cols-3 ">
                <CityCombobox name="where" placeholder={where} />
                <DatePickerWithRange placeholder={when} />
                <GuestInput theme="light" />
            </Inputs>
            <Button hasArrowIcon className="self-end">{search}</Button>
        </FormUrl>
    );
}

export default FormSearch;
