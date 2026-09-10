import { ReactNode } from "react";
import { SmallArrow } from "../Icons/Arrows";

type H1Props = {
    children: ReactNode;
    className?: string;
};


function H1({ children, className = "" }: H1Props) {
    return (
        <h1 className={`text-3xl leading-tight text-white lg:text-[2.75rem] ${className}` }>
            {children}
        </h1>
    );
}
export default H1
export type { H1Props }