import type { ReactNode } from "react";

type ChildrenProps = {
    children: ReactNode;
};

export function ImageColumn({ children }: ChildrenProps) {
    return (
        <div className="relative md:basis-1/2 flex w-full flex-col items-center justify-center gap-2.5 border-t border-[#AAA] md:border-none lg:pt-6.5 lg:pe-4 lg:pb-6.5 lg:ps-6.5 p-3">
            {children}
        </div>
    );
}
