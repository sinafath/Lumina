import { ReactNode } from "react";
import { cn } from "@/ui/lib/utils";

type ParagraphBigProps = {
    children: ReactNode;
    className?: string;
};


function ParagraphBig({ children, className = "" }: ParagraphBigProps) {
    return (
        <p className={cn("text-lg lg:text-2xl leading-tight text-[#EBEBEA]", className)}>
            {children}
        </p>
    );
}
export default ParagraphBig
export type { ParagraphBigProps }