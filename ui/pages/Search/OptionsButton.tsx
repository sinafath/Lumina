

import { PureSmallArrow } from "@/ui/components/Icons";
import {  ToggleFormButton, ToggleProvider } from "@/ui/features/SearchForm";
import { getCurrentDictionary } from "@/ui/lib/i18n/dictionaries";
import FormOptions from "../Experience/FormOptions";

async function OptionsButton() {
    const {
        dictionary: {
            common: { moreOptions },
        },
    } = await getCurrentDictionary();
    return (
        <ToggleProvider>
            <ToggleFormButton
                className={`border-gray-400 bg-primary-200
                  text-black `}>
                {moreOptions}
                <PureSmallArrow className={"fill-black"} />
            </ToggleFormButton>
          <FormOptions/>
        </ToggleProvider>
    )
}

export default OptionsButton