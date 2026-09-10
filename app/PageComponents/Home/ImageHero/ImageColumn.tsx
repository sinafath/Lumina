import type { ReactNode } from "react";

type ChildrenProps = {
    children: ReactNode;
};

export function ImageColumn({ children }: ChildrenProps) {
    return (
        <div className="relative md:basis-1/2 flex w-full flex-col items-center justify-center gap-2.5 border-t border-[#AAA] md:border-none lg:pt-[1.625rem] lg:pr-4 lg:pb-[1.625rem] lg:pl-[1.625rem] p-3">
            {children}
        </div>
    );
}
