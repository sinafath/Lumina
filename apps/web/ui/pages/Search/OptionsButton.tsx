

import { PureSmallArrow } from "@/ui/components/Icons";
import { ToggleFormButton, ToggleProvider } from "@/web/ui/features/ToggleFormButton";
import { getCurrentDictionary } from "@/shared/i18n/dictionaries";
import FormOptions from "../Experience/FormOptions";
import { Suspense } from "react";
import FormOptionsSkeleton from "@/web/ui/features/Skeleton/FormOptionsSkeleton";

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
            <Suspense fallback={<FormOptionsSkeleton />}>
                    <FormOptions />
            </Suspense>
        </ToggleProvider>
    )
}

export default OptionsButton