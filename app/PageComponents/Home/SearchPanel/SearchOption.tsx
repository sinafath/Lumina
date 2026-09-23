import type {InputHTMLAttributes } from "react";

export function SearchOption({ className = "", ...props }: InputHTMLAttributes<HTMLInputElement>) {
    return (
        <input
            className={`border-b border-[#AAAAAA] pb-2 w-full lg:h-8.75 text-left text-lg text-[#EBEBEA] placeholder:text-[#EBEBEA] ${className}`}
            {...props}
        />
    );
}