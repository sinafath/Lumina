import { CloseButton, CloseRow, Inputs } from "@/ui/features/Forms";
import Select from "@/ui/components/Select/Select";
import { getCurrentDictionary } from "@/ui/lib/i18n/dictionaries";
import FormSearchPage from "@/ui/features/Forms/FormSearchPage.";
import { listCategories } from "@/database/repositories";

async function FormOptionsContent() {
  const {
    locale,
    dictionary: {
      common: { moreOptions, none, price, priceItems, experienceType },
    },
  } = await getCurrentDictionary();
  const categories =
    await listCategories({ language: locale });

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
        <Select
          color="black"
          name="category"
          placeholder={experienceType}
          items={[
            { label: none, value: "none" },
            ...categories.map(({ id, translations: [{ name }] }) => ({
              label: name,
              value: String(id),
            })),
          ]}
        />
      </Inputs>
    </FormSearchPage>
  );
}

export default FormOptionsContent;
