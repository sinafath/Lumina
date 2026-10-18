import type { ReactNode } from "react";
import { cn } from "@/ui/lib/utils";

type DescriptionProps = {
    children: ReactNode;
    className?: string;
};

function Description({ children, className = "" }: DescriptionProps) {
    return <p className={cn("text-[#EBEBEA]", className)}>{children}</p>;
}

export default Description;