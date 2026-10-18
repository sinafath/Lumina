import { ReactNode } from "react";
import { cn } from "@/ui/lib/utils";

type ParagraphSmallProps = {
    children: ReactNode;
    className?: string;
};


function ParagraphSmall({ children, className = "" }: ParagraphSmallProps) {
    return (
        <p className={cn("text-white  md:text-lg", className)}>
            {children}
        </p>
    );
}
export default ParagraphSmall
export type { ParagraphSmallProps }