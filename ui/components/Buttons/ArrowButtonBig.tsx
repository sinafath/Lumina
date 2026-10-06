import { BigArrow } from "../Icons/Arrows";

type ArrowButtonBigProps = {
    children: string;
    className?: string;
};


function ArrowButtonBig({ children, className = "" }: ArrowButtonBigProps) {
    return (
        <button className={`flex cursor-pointer flex-wrap items-center 
        justify-center gap-2 rounded-lg bg-[#E8C670] 
         px-2 py-3 lg:p-3  lg:gap-3 lg:rounded-lg text-[#1A1A1A]  ${className}`}>
            {children}
            <BigArrow />
        </button>
    );
}
export default ArrowButtonBig
export type { ArrowButtonBigProps }