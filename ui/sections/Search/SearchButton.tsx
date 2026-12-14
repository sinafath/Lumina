

import { PureSmallArrow } from "@/ui/components/Icons";
import ButtonForm from "../../styles/Search/Search";
import {
  CloseButton,
  CloseRow,
} from "@/ui/features/ToggleFormButton";
import { ToggleFormButton, ToggleProvider } from "@/ui/features/ToggleFormButton";
import DatePickerRange from "@/ui/components/Date/RangeDatePicker";
import GuestInput from "@/ui/features/Inputs/GuestInput/GuestInput";
import CityCombobox from "@/ui/features/Inputs/CityCombobox";
import SearchFiltersForm from "@/ui/features/Forms/FormComponents/SearchFiltersForm";
import { getCurrentDictionary } from "@/ui/lib/i18n/dictionaries";
import SearchSummary from "./SearchSummary";
import { Suspense } from "react";
import SearchFormSkeleton from "../../features/Skeleton/SearchFormSkeleton";
import Inputs from "@/ui/styles/shares/Inputs/Inputs";


async function SearchButton() {
  const {
    dictionary: {
      common: { where, when, search },
    },

  } = await getCurrentDictionary();

  return (
    <ToggleProvider>
      <ToggleFormButton>
        <Suspense fallback={null}>
          <SearchSummary />
        </Suspense>
        <PureSmallArrow className="fill-primary-200" />
      </ToggleFormButton>
      <Suspense fallback={<SearchFormSkeleton />}>
        <SearchFiltersForm
          className="xl:flex-col">
          <CloseRow>
            <CloseButton />
          </CloseRow>
          <Inputs className="lg:grid lg:me-2 xl:me-0 xl:flex lg:grid-cols-3">
            <CityCombobox name="where" placeholder={where} />
            <DatePickerRange placeholder={when} />
            <GuestInput />
          </Inputs>
          <ButtonForm>{search}</ButtonForm>
        </SearchFiltersForm>
      </Suspense>
    </ToggleProvider>
  );
}


export default SearchButton;

