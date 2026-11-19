"use client";

import { searchCities } from "@/actions/searchCities";
import ComboboxSearchable from "@/ui/components/Combobox/ComboboxSearchable/ComboboxSearchable";
import { useDictionary } from "@/ui/lib/hooks/useDictionary";

type CityComboboxProps = {
  placeholder: string;
  name:string
};

export default function CityCombobox(props: CityComboboxProps) {
  const {
    dictionary: {
      common: { citySearchFailure, noCitiesFound, searching, tryAgain },
    },
  } = useDictionary();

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
