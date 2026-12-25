

import { PureSmallArrow } from "@/ui/components/Icons";
import ButtonForm from "@/web/ui/styles/Search/Search";
import {
  CloseButton,
  CloseRow,
} from "@/web/ui/features/ToggleFormButton";
import { ToggleFormButton, ToggleProvider } from "@/web/ui/features/ToggleFormButton";
import DatePickerRange from "@/ui/components/Date/RangeDatePicker";
import GuestInput from "@/web/ui/features/Inputs/GuestInput/GuestInput";
import CityCombobox from "@/web/ui/features/Inputs/CityCombobox";
import SearchFiltersForm from "@/web/ui/features/Forms/SearchFiltersForm";
import { getCurrentDictionary } from "@/shared/i18n/dictionaries";
import SearchSummary from "./SearchSummary";
import { Suspense } from "react";
import SearchFormSkeleton from "@/web/ui/features/Skeleton/SearchFormSkeleton";
import Inputs from "@/web/ui/styles/shares/Inputs/Inputs";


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

