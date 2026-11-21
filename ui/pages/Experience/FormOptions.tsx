import { CloseButton, CloseRow, Inputs } from "@/ui/features/Forms";
import Select from "@/ui/components/Select/Select";
import { getCurrentDictionary } from "@/ui/lib/i18n/dictionaries";
import FormSearchPage from "@/ui/features/Forms/FormSearchPage.";

async function FormOptionsContent() {
  const {
    dictionary: {
      common: { moreOptions, price, experienceType },
    },
  } = await getCurrentDictionary();
  return (
    <FormSearchPage className={"py-3 bg-primary-200"}>
      <CloseRow className="justify-between mb-3 flex-row"  >
        <h3 className="text-lg text-black md:text-xl">{moreOptions}</h3>
        <CloseButton IconClassName="stroke-black" />
      </CloseRow>
      <Inputs>
        <Select
          color="black" placeholder={price} />
        <Select
          color="black" placeholder={experienceType} />
      </Inputs>
    </FormSearchPage>
  );
}

export default FormOptionsContent;
