import { cn } from "cn";
import type { InputHTMLAttributes } from "react";

type Input = InputHTMLAttributes<HTMLInputElement> & {
    theme?: "dark" | "light"
}
export function Input({ theme = "light", className = "", ...props }: Input) {
    const themeClassName = theme === "light" ? ` border-[#AAAAAA] text-white placeholder:text-[#EBEBEA]` : `border-[#4C4A4A] 
                             text-[#1A1A1A]
                             placeholder:text-[#333333]`

    return (
        <input
            className={cn(themeClassName, `border-b  pb-2 w-full lg:h-8.75 text-left`, className)}
            {...props}
        />
    );
}