import { cn } from "cn";
import { BigArrow, PureSmallArrow } from "../Icons/Arrows";

type ArrowButtonProps = {
    children: string;
    className?: string;
    fullWidth?: boolean;
    theme?: "solid" | "outline";
    size?: "big" | "small"
};

function ArrowButton({ children, 
     theme = "solid", size = "small",
     className = "", fullWidth = false }: ArrowButtonProps) {
    const styleSize = size === "small" ?
        `w-fit py-2 px-3 gap-2 rounded-sm text-lg` :
        `gap-2 rounded-lg  px-2 py-3 lg:p-3 flex-wrap lg:gap-3`
    const themeStyle = theme === "solid" ? `bg-primary-200 
        text-[#1A1A1A]` : `text-[#1A1A1A] border border-[#1A1A1A] bg-primary-200`
    return (
        <button className={cn(styleSize, fullWidth && "w-full", themeStyle, `flex cursor-pointer items-center 
        justify-center
           `, className)}>
            {children}
            {size === "small" ? <PureSmallArrow /> :
                <BigArrow />}
        </button>
    );
}

export default ArrowButton
export type { ArrowButtonProps }