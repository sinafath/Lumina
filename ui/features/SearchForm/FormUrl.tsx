"use client";

import { ComponentProps } from "react";
import { cn } from "cn";
import { useOptionalToggle } from "./ToggleContext";
import FormUrlBase from "@/ui/components/Form/FormUrl";
import { searchOutputSchema, searchSchema } from "./schema";
import { FormUrlAdvanced as FormUrlAdvancedBase } from "@/ui/components/Form/FormUrlAdvanced";

const homePageFormStyle = cn(
    "flex w-full flex-col gap-3 border-b border-gray-400 bg-gray-900 p-3",
    "md:border-e",
    "lg:flex-row lg:pt-4 lg:pe-5 lg:pb-4 lg:ps-4"
);
const simpleFormSearchStyle = "border border-t-0 md:border-t gap-0 md:flex"
type FormUrlBaseProps = Omit<
    ComponentProps<typeof FormUrlBase>,
    "outputSchema" | "to"
>
type FormUrlAdvancedProps = Omit<
    ComponentProps<typeof FormUrlAdvancedBase>,
    "schema"
>
function FormUrl({ className = "", ...props }: FormUrlBaseProps) {
    return (
        <FormUrlBase
            to="search"
            outputSchema={searchOutputSchema}
            className={cn(homePageFormStyle, className)}
            {...props}
        />
    );
}
function FormUrlAdvanced({ className = "", ...props }: FormUrlAdvancedProps) {
    return (
        <FormUrlAdvancedBase
            outputSchema={searchOutputSchema}
            schema={searchSchema}
            className={cn(homePageFormStyle, className)}
            {...props}
        />
    );
}
function SimpleFormSearchContainer({ className, ...props }: FormUrlAdvancedProps) {
    return <FormUrlAdvancedBase
        outputSchema={searchOutputSchema}
        schema={searchSchema}
        className={cn(homePageFormStyle, simpleFormSearchStyle, "flex"
            , className)}
        {...props} />
}
function FormSearchContainer({ className, ...props }: FormUrlAdvancedProps) {
    const context = useOptionalToggle();
    return <FormUrlAdvancedBase
        outputSchema={searchOutputSchema}
        schema={searchSchema}
        className={cn(
            homePageFormStyle,
            simpleFormSearchStyle,
            context?.isOpen ? "flex" : "hidden"
            , className)}
        {...props} />
}


export { SimpleFormSearchContainer, homePageFormStyle, FormUrl }
export default FormSearchContainer