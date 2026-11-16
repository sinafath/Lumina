"use client";

import { ComponentProps, HTMLAttributes } from "react";
import { cn } from "cn";
import { useOptionalToggle } from "./ToggleContext";
import { FormUrl as FormUrlBase } from "@/ui/components/Form/FormUrl";
import z from "zod";

const homePageFormStyle = cn(
  "flex w-full flex-col gap-3 border-b border-gray-400 bg-gray-900 p-3",
  "md:border-e",
  "lg:flex-row lg:pt-4 lg:pe-5 lg:pb-4 lg:ps-4"
);
const simpleSearchPanelStyle = "border border-t-0 md:border-t gap-0 md:flex"
type FormUrlBaseProps = Omit<
  React.ComponentProps<typeof FormUrlBase>,
  "schema"
>
function FormUrl({ className = "", ...props }: FormUrlBaseProps) {
     const schema = z.object({
           where: z.array(z.object({ name: z.string() })).optional(),
           dateRange: z.object({
               start: z.unknown(),
               end: z.unknown(),
           }).optional(),
       });
    return (
        <FormUrlBase
        schema={schema}
            className={cn(homePageFormStyle, className)}
            {...props}
        />
    );
}
type SearchPanelContainerProps = ComponentProps<typeof SearchPanelContainerHome>
function SearchPanelContainerHome({ className = "", ...props }: HTMLAttributes<HTMLElement>) {
    return (
        <section
            className={cn(homePageFormStyle, className)}
            {...props}
        />
    );
}
function SimpleSearchPanelContainer({ className, ...props }: SearchPanelContainerProps) {
    return <SearchPanelContainerHome
        className={cn(simpleSearchPanelStyle, "flex"
            , className)}
        {...props} />
}
function SearchPanelContainer({ className, ...props }: SearchPanelContainerProps) {
    const context = useOptionalToggle();
    return <SearchPanelContainerHome
        className={cn(simpleSearchPanelStyle,
            context?.isOpen ? "flex" : "hidden"
            , className)}
        {...props} />
}


export { SearchPanelContainerHome,SimpleSearchPanelContainer,homePageFormStyle,FormUrl }
export default SearchPanelContainer