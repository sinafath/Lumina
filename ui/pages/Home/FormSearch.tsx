
import { Inputs } from "@/ui/components/Input";
import { Button } from "@/ui/components/Buttons";
import RangeDatePicker from "@/ui/components/Date/RangeDatePicker";
import GuestInput from "@/ui/features/GuestInput/GuestInput";
import CityCombobox from "@/ui/features/CityCombobox/CityCombobox";
import FormSearchHome from "@/ui/features/Forms/FormHomePage";
import { getCurrentDictionary } from "@/ui/lib/i18n/dictionaries";

async function FormSearch() {
  const {
    dictionary: {
      common: { search, where, when },
    },
  } =  await getCurrentDictionary();
  return (
    <FormSearchHome>
      <Inputs className="lg:grid lg:grid-cols-3">
        <CityCombobox name="where" placeholder={where} />
        <RangeDatePicker placeholder={when} />
        <GuestInput/>
      </Inputs>
      <Button hasArrowIcon className="self-end">
        {search}
      </Button>
    </FormSearchHome>
  );
}

export default FormSearch;
