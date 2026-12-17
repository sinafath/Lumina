"use client"
import { cn } from "cn";
import type { InputHTMLAttributes } from "react";
import { useControllerForm } from "../Form/FormAppContext";
import { themeType } from "./theme";

const themeStyles = {
  white:  ` border-gray-400 text-white placeholder:text-gray-200 disabled:border-0`,
  black: `border-gray-800 text-black placeholder:text-gray-900  disabled:border-0`,
};

type Input = InputHTMLAttributes<HTMLInputElement> & {
    theme?: themeType
    name:string
}

function Input({ theme = "white", className = "", name, ...props }: Input) {
    const {
        field,
        fieldState: { error },
      } = useControllerForm(name)
    
    return (
        <div className="relative w-full">
            <input
                {...field}
                {...props}
                aria-invalid={!!error}
                className={cn(
                    themeStyles[theme],
                    `outline-none focus:outline-none 
                focus:ring-0 border-b pb-2 w-full lg:h-8.75 text-start disabled:cursor-not-allowed`,
                    error && "border-red-500",
                    className
                )}
            />
            {error && (
                <p className="absolute inset-s-0 top-full z-10 mt-1 text-xs text-red-500">
                    {error.message ?? "Invalid value"}
                </p>
            )}
        </div>
    );
}


export default Input;
