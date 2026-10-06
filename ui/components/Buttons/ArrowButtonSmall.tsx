import { PureSmallArrow } from "../Icons/Arrows";

type ArrowButtonSmallProps = {
    children: string;
    className?: string;
};


function ArrowButtonSmall({ children, className = "" }: ArrowButtonSmallProps) {
    return (
        <button className={`cursor-pointer w-fit flex py-2 px-3 justify-center items-center gap-2 rounded-sm bg-[#E8C670] text-[#1A1A1A] text-lg ${className}`}>
            {children}
            <PureSmallArrow/>
        </button>
    );
}
export default ArrowButtonSmall
export type { ArrowButtonSmallProps }