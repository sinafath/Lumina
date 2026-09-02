import { BigArrow } from "../Icons/Arrows";

type ArrowButtonBigProps = {
    children: string;
    className?: string;
};


function ArrowButtonBig({ children, className = "" }: ArrowButtonBigProps) {
    return (
        <button className={`flex max-w-full cursor-point er flex-wrap items-center 
        justify-center gap-2 rounded-lg bg-[#E8C670] text-[#1A1A1A]
         px-2 py-3 text-base text-[#1A1A1A]  ${className}`}>
            {children}
            <BigArrow />
        </button>
    );
}
export default ArrowButtonBig
export type { ArrowButtonBigProps }