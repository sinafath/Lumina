import { listCategories } from "@/database/repositories";
import Select from "@/ui/components/Select/Select";
import { getCurrentDictionary } from "@/ui/lib/i18n/dictionaries";

async function CategorySelect(){
   const {
      locale,
      dictionary: {
        common: { none, experienceType },
      },
    } = await getCurrentDictionary();
    const categories = await listCategories();
    return   <Select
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
}
export default CategorySelect