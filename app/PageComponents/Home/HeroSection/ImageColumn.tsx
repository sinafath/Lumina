import type { ReactNode } from "react";

type ChildrenProps = {
    children: ReactNode;
};

export function ImageColumn({ children }: ChildrenProps) {
    return (
        <div className="relative   flex w-full flex-col items-center justify-center gap-2.5 border-t border-[#AAA]  lg:pt-[26px] lg:pr-4 lg:pb-[26px] lg:pl-[26px] p-3">
            {children}
        </div>
    );
}
