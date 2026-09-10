import { ReactNode } from "react";
import { SmallArrow } from "../Icons/Arrows";
import { cn } from "@/lib/utils";

type ParagraphSmallProps = {
    children: ReactNode;
    className?: string;
};


function ParagraphSmall({ children, className = "" }: ParagraphSmallProps) {
    return (
        <p className={cn("text-white text-base md:text-lg", className)}>
            {children}
        </p>
    );
}
export default ParagraphSmall
export type { ParagraphSmallProps }