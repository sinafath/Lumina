import { ComponentProps } from "react";
import { SearchPanelContainer as SearchPanelContainerCore } from "../../Home/SearchPanel";
import { cn } from "cn";


type SearchPanelContainer = ComponentProps<typeof SearchPanelContainerCore> & {
    isOpen:boolean
}
function SearchPanelContainer({className,isOpen,...props}:SearchPanelContainer){
    return <SearchPanelContainerCore 
    className={cn("border border-t-0 md:border-t gap-0 md:flex xl:w-full ",
        isOpen ? "flex" : "hidden"
        ,className)}
         {...props}/>
}

export default SearchPanelContainer