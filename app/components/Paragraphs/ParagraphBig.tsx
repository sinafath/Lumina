import { ReactNode } from "react";
import { SmallArrow } from "../Icons/Arrows";

type ParagraphBigProps = {
    children: ReactNode;
    className?: string;
};


function ParagraphBig({ children, className = "" }: ParagraphBigProps) {
    return (
        <p className={`max-w-full text-lg lg:text-2xl leading-tight text-[#EBEBEA]  ${className}` }>
            {children}
        </p>
    );
}
export default ParagraphBig
export type { ParagraphBigProps }