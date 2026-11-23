import { CloseButton, CloseRow, Inputs } from "@/ui/features/Forms";
import Select from "@/ui/components/Select/Select";
import { getCurrentDictionary } from "@/ui/lib/i18n/dictionaries";
import FormSearchPage from "@/ui/features/Forms/FormSearchPage.";
import CategorySelect from "@/ui/features/CategorySelect/CategorySelect";

async function FormOptionsContent() {
  const {
    dictionary: {
      common: { moreOptions, price, priceItems },
    },
  } = await getCurrentDictionary();

  return (
    <FormSearchPage syncOnChange className={"py-3 bg-primary-200"}>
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
    </FormSearchPage>
  );
}

export default FormOptionsContent;
