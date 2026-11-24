import type { ReactNode } from "react";
import { cn } from "@/ui/lib/utils";
type DescriptionProps = {
    children: ReactNode;
    className?: string;
};

async function Description({ children, className = "" }: DescriptionProps) {
    return <p className={cn("text-gray-200 line-clamp-2", className)}>{children}</p>;
}

export default Description;