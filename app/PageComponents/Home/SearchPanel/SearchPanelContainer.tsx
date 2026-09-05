import type { HTMLAttributes } from "react";

export function SearchPanelContainer({ className = "", ...props }: HTMLAttributes<HTMLElement>) {
    return (
        <section
            className={`md:border-e border-b border-t border-[#AAAAAA] w-full lg:flex-row lg:pt-4 lg:pe-5 lg:pb-4 lg:ps-4 bg-[#333] p-3 flex flex-col gap-3 ${className}`}
            {...props}
        />
    );
}