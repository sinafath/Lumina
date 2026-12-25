
"use client"
import { cn } from "cn";
import FormUrlBase from "@/ui/components/Form/FormUrl";
import { useOptionalToggle } from "../ToggleFormButton/ToggleContext";
import { searchOutputSchema, searchSchema } from "../../../database/lib/schema/searchSchema";
import { ComponentProps } from "react";
import { homePageFormStyle } from "./HomeSearchForm";
type FormUrldProps = Omit<
    ComponentProps<
        typeof FormUrlBase<typeof searchSchema, typeof searchOutputSchema>
    >,
    "schema" | "outputSchema"
>;

function SearchFiltersForm({ className, ...props }: FormUrldProps) {
    const context = useOptionalToggle();
    return <FormUrlBase
        className={cn(
            homePageFormStyle,
            "border border-t-0 md:border-t gap-0 md md:flex",
            context?.isOpen ? "flex" : "hidden"
            , className)}
        outputSchema={searchOutputSchema}
        schema={searchSchema}
        {...props} />
}

export default SearchFiltersForm