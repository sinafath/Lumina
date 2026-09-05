import type { ButtonHTMLAttributes } from "react";

export function SearchOption({ className = "", ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
    return (
        <button
            className={`border-b border-[#AAAAAA] pb-2 w-full lg:h-[35px] text-left text-lg text-[#EBEBEA] ${className}`}
            {...props}
        />
    );
}