"use client";

import { ComponentProps } from "react";
import { cn } from "cn";
import FormUrlBase from "@/ui/components/Form/FormUrl";
import { useOptionalToggle } from "./ToggleContext";
import { FormUrlAdvanced as FormUrlAdvancedBase } from "@/ui/components/Form/FormUrlAdvanced";
import { hasChildren } from "@/ui/lib/type";

const homePageFormStyle = cn(
    "flex w-full flex-col gap-3 border-b border-gray-400 bg-gray-900 p-3",
    "md:border-e",
    "lg:flex-row lg:pt-4 lg:pe-5 lg:pb-4 lg:ps-4"
);
const simpleFormSearchStyle = "border border-t-0 md:border-t gap-0 md:flex"
type FormUrlBaseProps =  ComponentProps<typeof FormUrlBase>

type FormUrlAdvancedProps = ComponentProps<typeof FormUrlAdvancedBase>

function FormHomeHero({ className = "", ...props }: FormUrlBaseProps) {
    return (
        <FormUrlBase
            className={cn(homePageFormStyle, className)}
            {...props}
        />
    );
}

function SimpleFormSearchContainer({ className,children, ...props }: hasChildren &{className:string}) {
    return <div
        className={cn(homePageFormStyle, simpleFormSearchStyle, "flex"
            , className)}
               {...props} 
     >
        {children}
        </div>
}
function FormSearchPage({ className, ...props }: FormUrlAdvancedProps) {
    const context = useOptionalToggle();
    return <FormUrlAdvancedBase
        className={cn(
            homePageFormStyle,
            simpleFormSearchStyle,
            context?.isOpen ? "flex" : "hidden"
            , className)}
        {...props} />
}


export { SimpleFormSearchContainer, homePageFormStyle, FormHomeHero }
export default FormSearchPage