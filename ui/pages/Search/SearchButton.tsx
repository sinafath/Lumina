
import { PureSmallArrow } from "@/ui/components/Icons";
import ButtonForm from "../../styles/Search/Search";
import {
  CloseButton,
  CloseRow,
  Inputs,
} from "@/ui/features/Forms";
import { ToggleFormButton, ToggleProvider } from "@/ui/features/ToogleFormButton";

import DatePickerRange from "@/ui/components/Date/RangeDatePicker";
import GuestInput from "@/ui/features/Inputs/GuestInput/GuestInput";
import CityCombobox from "@/ui/features/Inputs/CityCombobox";
import SearchFiltersForm from "@/ui/features/Forms/FormComponents/SearchFiltersForm";
import { getCurrentDictionary } from "@/ui/lib/i18n/dictionaries";
import { Suspense } from "react";
import SearchFormSkeleton from "../../features/Skeleton/SearchFormSkeleton";
async function SearchButton() {
  const {
    dictionary: {
      experience: { searchSummary },
      common: { where, when, search },
    },
  } = await getCurrentDictionary();
  return (
    <ToggleProvider>
      <ToggleFormButton>
        {searchSummary}
        <PureSmallArrow className="fill-primary-200" />
      </ToggleFormButton>
      <Suspense fallback={<SearchFormSkeleton/>}>
      <SearchFiltersForm
        className="xl:flex-col">
        <CloseRow>
          <CloseButton />
        </CloseRow>
        <Inputs>
          <CityCombobox name="where" placeholder={where} />
          <DatePickerRange placeholder={when} />
          <GuestInput  />
        </Inputs>
        <ButtonForm>{search}</ButtonForm>
      </SearchFiltersForm>
      </Suspense>
    </ToggleProvider>
  );
}

export default SearchButton;
