import { cn } from "cn";
import type {InputHTMLAttributes } from "react";

export function Input({ className = "", ...props }: InputHTMLAttributes<HTMLInputElement>) {
    return (
        <input
            className={cn(`border-b border-[#AAAAAA] pb-2 w-full lg:h-8.75 text-left text-lg text-white placeholder:text-[#EBEBEA]` ,className)}
            {...props}
        />
    );
}