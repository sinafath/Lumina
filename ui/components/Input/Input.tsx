import { cn } from "cn";
import type { InputHTMLAttributes } from "react";


type Input = InputHTMLAttributes<HTMLInputElement> & {
    theme?: "dark" | "light"
}
 function Input({ theme = "light", className = "", ...props }: Input) {
    const themeClassName = theme === "light" ?
        ` border-gray-400 text-white placeholder:text-gray-200` :
        `border-gray-800 text-black placeholder:text-gray-900`
    return (
        <input
            className={cn(themeClassName, `outline-none focus:outline-none focus:ring-0 border-b pb-2 w-full lg:h-8.75 text-start`, className)}
            {...props}
        />
    );
}
export {Input}