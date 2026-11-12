"use client";

import { ComponentProps, HTMLAttributes } from "react";
import { cn } from "cn";
import { useOptionalToggle } from "./ToggleContext";


type SearchPanelContainerProps = ComponentProps<typeof SearchPanelContainerHome>
function SearchPanelContainerHome({ className = "", ...props }: HTMLAttributes<HTMLElement>) {
    return (
        <section
            className={cn(`md:border-e border-b border-gray-400
                 w-full lg:flex-row lg:pt-4 lg:pe-5 lg:pb-4 
                 lg:ps-4 bg-gray-900 p-3 flex flex-col gap-3`, className)}
            {...props}
        />
    );
}
const seachPanelStyle = "border border-t-0 md:border-t gap-0 md:flex"
function SimpleSearchPanelContainer({ className, ...props }: SearchPanelContainerProps) {
    return <SearchPanelContainerHome
        className={cn(seachPanelStyle, "flex"
            , className)}
        {...props} />
}
function SearchPanelContainer({ className, ...props }: SearchPanelContainerProps) {
    const context = useOptionalToggle();
    return <SearchPanelContainerHome
        className={cn(seachPanelStyle,
            context?.isOpen ? "flex" : "hidden"
            , className)}
        {...props} />
}


export { SearchPanelContainerHome,SimpleSearchPanelContainer }
export default SearchPanelContainer