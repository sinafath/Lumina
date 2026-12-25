import type { ReactNode } from "react";
import { cn } from "@/ui/lib/utils";

type DetailsRowProps = {
    children: ReactNode;
    className?: string;
};

function DetailsRow({ children, className }: DetailsRowProps) {
    return <div className={cn("flex w-full flex-row items-start justify-between", className)}>{children}</div>;
}

export default DetailsRow;
