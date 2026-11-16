"use client";

import { ComponentProps, HTMLAttributes } from "react";
import { cn } from "cn";
import { useOptionalToggle } from "./ToggleContext";
import { FormUrl as FormUrlBase } from "@/ui/components/Form/FormUrl";
import { searchOutputSchema, searchSchema } from "./schema";

const homePageFormStyle = cn(
    "flex w-full flex-col gap-3 border-b border-gray-400 bg-gray-900 p-3",
    "md:border-e",
    "lg:flex-row lg:pt-4 lg:pe-5 lg:pb-4 lg:ps-4"
);
const simpleFormSearchStyle = "border border-t-0 md:border-t gap-0 md:flex"
type FormUrlBaseProps = Omit<
    React.ComponentProps<typeof FormUrlBase>,
    "schema"
>
function FormUrl({ className = "", ...props }: FormUrlBaseProps) {
    return (
        <FormUrlBase
            defaultPathname="search"
            outputSchema={searchOutputSchema}
            schema={searchSchema}
            className={cn(homePageFormStyle, className)}
            {...props}
        />
    );
}
type FormSearchContainerProps = ComponentProps<typeof FormSearchContainerHome>
function FormSearchContainerHome({ className = "", ...props }: HTMLAttributes<HTMLElement>) {
    return (
        <section
            className={cn(homePageFormStyle, className)}
            {...props}
        />
    );
}
function SimpleFormSearchContainer({ className, ...props }: FormSearchContainerProps) {
    return <FormSearchContainerHome
        className={cn(simpleFormSearchStyle, "flex"
            , className)}
        {...props} />
}
function FormSearchContainer({ className, ...props }: FormSearchContainerProps) {
    const context = useOptionalToggle();
    return <FormSearchContainerHome
        className={cn(simpleFormSearchStyle,
            context?.isOpen ? "flex" : "hidden"
            , className)}
        {...props} />
}


export { FormSearchContainerHome, SimpleFormSearchContainer, homePageFormStyle, FormUrl }
export default FormSearchContainer