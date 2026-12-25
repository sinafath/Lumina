
import { searchCities } from "@/web/actions/searchCities";
import ComboboxSearchable from "@/ui/components/Combobox/ComboboxSearchable/ComboboxSearchable";
import { getCurrentDictionary } from "@/shared/i18n/dictionaries";

type CityComboboxProps = {
  placeholder: string;
  name:string
};

export default async function CityCombobox(props: CityComboboxProps) {
  const {
    dictionary: {
      common: { citySearchFailure, noCitiesFound, searching, tryAgain },
    },

  } = await getCurrentDictionary();
  return (
    <ComboboxSearchable
      action={searchCities}
      messages={{
        noItemsFound: noCitiesFound,
        searchError: citySearchFailure,
        searching,
        retryLabel: tryAgain,
      }}
      {...props}
    />
  );
}
