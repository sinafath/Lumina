"use client";

import { Inputs } from "@/ui/components/Input";
import { FormHomeHero } from "@/ui/features/SearchForm/Forms";
import { Button } from "@/ui/components/Buttons";
import RangeDatePicker from "@/ui/components/Date/RangeDatePicker";
import GuestInput from "@/ui/features/GuestInput/GuestInput";
import CityCombobox from "@/ui/features/CityCombobox/CityCombobox";
import { useDictionary } from "@/ui/lib/hooks/useDictionary";
import { searchOutputSchema } from "@/ui/features/SearchForm/schema";

function FormSearch() {
  const {
    dictionary: {
      common: { search, where, when },
    },
  } = useDictionary();
  return (
    <FormHomeHero
      to="search"
      outputSchema={searchOutputSchema}>
      <Inputs className="lg:grid lg:grid-cols-3">
        <CityCombobox name="where" placeholder={where} />
        <RangeDatePicker placeholder={when} />
        <GuestInput/>
      </Inputs>
      <Button hasArrowIcon className="self-end">
        {search}
      </Button>
    </FormHomeHero>
  );
}

export default FormSearch;
