import { ComponentProps, HTMLAttributes } from "react";
import { cn } from "cn";


type SearchPanelContainer = ComponentProps<typeof SearchPanelContainerHome> & {
    isOpen:boolean
}

 function SearchPanelContainerHome({ className = "", ...props }: HTMLAttributes<HTMLElement> ) {
    return (
        <section
            className={cn(`md:border-e border-b border-gray-400
                 w-full lg:flex-row lg:pt-4 lg:pe-5 lg:pb-4 
                 lg:ps-4 bg-gray-900 p-3 flex flex-col gap-3`, className)}
            {...props}
        />
    );
}

function SearchPanelContainer({className,isOpen,...props}:SearchPanelContainer){
    return <SearchPanelContainerHome 
    className={cn("border border-t-0 md:border-t gap-0 md:flex xl:w-full ",
        isOpen ? "flex" : "hidden"
        ,className)}
         {...props}/>
}

export {SearchPanelContainerHome}
export default SearchPanelContainer