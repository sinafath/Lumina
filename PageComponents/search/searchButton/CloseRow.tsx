import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type CloseRowProps = {
    className?: string;
    children: ReactNode;
};

function CloseRow({ className, children }: CloseRowProps) {
    return (
        <div className={cn("flex w-full   flex-col items-end", className)}>
            {children}
        </div>
    );
}

export default CloseRow;