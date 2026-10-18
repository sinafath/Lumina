import type { ReactNode } from "react";
import { cn } from "@/ui/lib/utils";

type CloseRowProps = {
    className?: string;
    children: ReactNode;
};

function CloseRow({ className, children }: CloseRowProps) {
    return (
        <div className={cn("flex w-full  md:hidden  flex-col items-end", className)}>
            {children}
        </div>
    );
}

export default CloseRow;