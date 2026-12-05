
import { cn } from "cn";
import { hasChildren } from "@/ui/lib/type";
import { homePageFormStyle } from "./HomeSearchForm";


function SimpleFormSearchContainer({ className,children, ...props }: hasChildren &{className:string}) {
    return <div
        className={cn(homePageFormStyle, "border border-t-0 md:border-t gap-0 flex", className)}
               {...props} 
     >
        {children}
        </div>
}

export { SimpleFormSearchContainer}
