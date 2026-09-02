import { ReactNode } from "react";
import { SmallArrow } from "../Icons/Arrows";

type H2Props = {
    children: ReactNode;
    className?: string;
};


function H2({ children, className = "" }: H2Props) {
    return (
        <h2 className={`max-w-full text-3xl leading-tight text-white sm:text-4xl ${className}` }>
            {children}
        </h2>
    );
}
export default H2
export type { H2Props }