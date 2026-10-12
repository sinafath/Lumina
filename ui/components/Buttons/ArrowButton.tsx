import { cn } from "cn";
import { BigArrow, PureSmallArrow } from "../Icons/Arrows";

type ArrowButtonProps = {
    children: string;
    className?: string;
    fullWidth?: boolean;
    size?: "big" | "small"
};


function ArrowButton({ children, size = "small", className = "", fullWidth = false }: ArrowButtonProps) {
    const smStyle = size === "small" && `w-fit  py-2 px-3 gap-2 rounded-sm text-lg `
    const bgStyle = size === "big" && `gap-2 rounded-lg  px-2 py-3 lg:p-3 flex-wrap lg:gap-3 `
    return (
        <button className={cn(smStyle, bgStyle, fullWidth && "w-full", `flex cursor-pointer items-center 
        justify-center
         bg-[#E8C670] 
        text-[#1A1A1A]  `, className)}>
            {children}
            {size === "small" ? <PureSmallArrow /> :
                <BigArrow />}
        </button>
    );
}
export default ArrowButton
export type { ArrowButtonProps }