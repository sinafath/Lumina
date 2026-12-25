
"use client"
import { cn } from "cn";
import FormUrlBase from "@/ui/components/Form/FormUrl";
import { useOptionalToggle } from "../ToggleFormButton/ToggleContext";
import {
    experienceSchema,
    searchOutputSchema,
} from "../../../database/lib/schema/searchSchema";
import { ComponentProps, useMemo } from "react";
import { homePageFormStyle } from "./HomeSearchForm";
import { useDictionary } from "@/ui/lib/hooks/useDictionary";
type FormUrldProps = Omit<
    ComponentProps<
        typeof FormUrlBase<
            ReturnType<typeof experienceSchema>,
            typeof searchOutputSchema
        >
    >,
    "schema" | "outputSchema"
>
function ExperienceForm({
    className,
    ...props
}: FormUrldProps) {
    const { dictionary: { common: { dateRangeRequired,
         guestsRequired } } } = useDictionary();
    const context = useOptionalToggle();
    const schema = useMemo(
        () => experienceSchema({ dateRangeRequired,
             guestsRequired }),
        [dateRangeRequired, guestsRequired],
    );
    return <FormUrlBase
        className={cn(
            homePageFormStyle,
            "border border-t-0 md:border-t gap-0 md md:flex",
            context?.isOpen ? "flex" : "hidden"
            , className)}
        outputSchema={searchOutputSchema}
        schema={schema}
        {...props} />
}

export default ExperienceForm