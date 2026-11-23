

import { PureSmallArrow } from "@/ui/components/Icons";
import { ToggleFormButton, ToggleProvider } from "@/ui/features/Forms";
import { getCurrentDictionary } from "@/ui/lib/i18n/dictionaries";
import FormOptions from "../Experience/FormOptions";
import { Suspense } from "react";
import FormOptionsSkeleton from "../../features/Skeleton/FormOptionsSkeleton";
import FormOptionsErrorBoundary from "../Experience/FormOptionsErrorBoundary";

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
                <FormOptionsErrorBoundary>
                    <FormOptions />
                </FormOptionsErrorBoundary>
            </Suspense>
        </ToggleProvider>
    )
}

export default OptionsButton