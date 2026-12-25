
import { Inputs } from "@/ui/components/Input";
import { Button } from "@/ui/components/Buttons";
import RangeDatePicker from "@/ui/components/Date/RangeDatePicker";
import GuestInput from "@/web/ui/features/Inputs/GuestInput/GuestInput";
import CityCombobox from "@/web/ui/features/Inputs/CityCombobox";
import { getCurrentDictionary } from "@/shared/i18n/dictionaries";
import HomeSearchForm from "@/web/ui/features/Forms/HomeSearchForm";
import Submit from "@/ui/components/Form/Submit";

async function FormSearch() {
  const {
    dictionary: {
      common: { search, where, when },
    },
  } =  await getCurrentDictionary();
  return (
    <HomeSearchForm>
      <Inputs className="lg:grid lg:grid-cols-3">
        <CityCombobox name="where" placeholder={where} />
        <RangeDatePicker placeholder={when} />
        <GuestInput/>
      </Inputs>
      <Submit hasArrowIcon className="self-end">
        {search}
      </Submit>
    </HomeSearchForm>
  );
}

export default FormSearch;
