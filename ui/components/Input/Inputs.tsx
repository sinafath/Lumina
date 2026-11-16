import type { HTMLAttributes } from "react";

export function Inputs({ className = "", ...props }: HTMLAttributes<HTMLDivElement>) {
    return (
        <div
            className={`flex flex-col gap-2  overflow-hidden  overflow-y-visible w-full lg:justify-between lg:flex-row lg:items-center ${className}`}
            {...props}
        />
    );
}