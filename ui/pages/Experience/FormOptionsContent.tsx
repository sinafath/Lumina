"use client";

import { useDictionary } from "@/ui/lib/hooks/useDictionary";
import { Input } from "@/ui/components/Input";
import { CloseButton, CloseRow, Inputs, FormSearch } from "@/ui/features/SearchForm";
import Select from "@/ui/components/Select/Select";

function FormOptionsContent() {
  const {
    dictionary: {
      common: { moreOptions, price, experienceType },
    },
  } = useDictionary();
  return (<></>
    // <FormSearch className={"py-3 bg-primary-200"}>
    //   <CloseRow className="justify-between mb-3 flex-row"  >
    //     <h3 className="text-lg text-black md:text-xl">{moreOptions}</h3>
    //     <CloseButton IconClassName="stroke-black" />
    //   </CloseRow>
    //   <Inputs>
    //     <Select
    //       color="dark" placeholder={price} />
    //     <Input
    //       color="dark" placeholder={experienceType} />
    //   </Inputs>
    // </FormSearch>
  );
}

export default FormOptionsContent;
