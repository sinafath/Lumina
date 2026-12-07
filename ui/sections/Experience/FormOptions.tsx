import { CloseButton, CloseRow } from "@/ui/features/ToggleFormButton";
import Select from "@/ui/components/Select/Select";
import { getCurrentDictionary } from "@/ui/lib/i18n/dictionaries";
import SearchFiltersForm from "@/ui/features/Forms/FormComponents/SearchFiltersForm";
import CategorySelect from "@/ui/features/Inputs/CategorySelect";
import Inputs from "@/ui/styles/shares/Inputs/Inputs";

async function FormOptions() {
  const {
    dictionary: {
      common: { moreOptions, price, priceItems },
    },
  } = await getCurrentDictionary();

  return (
    <SearchFiltersForm syncOnChange className={"py-3 bg-primary-200"}>
      <CloseRow className="justify-between mb-3 flex-row"  >
        <h3 className="text-lg text-black md:text-xl">{moreOptions}</h3>
        <CloseButton IconClassName="stroke-black" />
      </CloseRow>
      <Inputs>
        <Select
          color="black"
          name="price"
          placeholder={price}
          items={priceItems}
        />
        <CategorySelect />
      </Inputs>
    </SearchFiltersForm>
  );
}

export default FormOptions;
