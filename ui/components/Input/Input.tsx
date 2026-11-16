"use client"
import { cn } from "cn";
import type { InputHTMLAttributes } from "react";
import { useControllerForm } from "../Form/FormAppContext";

const themeStyles = {
  light:  ` border-gray-400 text-white placeholder:text-gray-200`,
  dark: `border-gray-800 text-black placeholder:text-gray-900`,
};

type Input = InputHTMLAttributes<HTMLInputElement> & {
    theme?: "dark" | "light"
}

 function Input({ theme = "light", className = "",name = "input", ...props }: Input) {
    const {
        field: { value, onChange }
      } = useControllerForm(name)
    
    return (
        <input

            className={cn( themeStyles[theme], `outline-none focus:outline-none 
                focus:ring-0 border-b pb-2 w-full lg:h-8.75 text-start`, className)}
            {...props}
        />
    );
}
export {Input}