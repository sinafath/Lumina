import { ReactNode } from "react";
import { cn } from "@/lib/utils";

type ParagraphGrayProps = {
    children: ReactNode;
    className?: string;
};

function ParagraphGray({ children, className = "" }: ParagraphGrayProps) {
    return <p className={cn("text-[#AAAAAA]", className)}>{children}</p>;
}

export default ParagraphGray