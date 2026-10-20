import { cn } from "cn";
import type { HTMLAttributes } from "react";

 function Message({ className = "", ...props }: HTMLAttributes<HTMLDivElement>) {
    return (
        <div
            className={cn(`flex  w-full items-center justify-center border-x border-b border-gray-400 py-2 lg:py-4 `,className) }
            {...props}
        />
    );
}
function Count({ className = "", ...props }: HTMLAttributes<HTMLSpanElement>) {
    return <span className={cn(`mx-1 text-primary-300`,className)} {...props} />;
}


export  {Message,Count}