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
  const categories = await listCategories();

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
            ...categories.flatMap(({ translations }) => {
              const englishName = translations.find(
                ({ language }) => language === "en",
              )?.name;
              if (!englishName) return [];

              return [{
                label:
                  translations.find(({ language }) => language === locale)
                    ?.name ?? englishName,
                value: englishName,
              }];
            }),
          ]}
        />
      </Inputs>
    </FormSearchPage>
  );
}

export default FormOptionsContent;
