import type { ReactNode } from "react";

type ChildrenProps = {
    children: ReactNode;
};

export function ImageColumn({ children }: ChildrenProps) {
    return (
        <div className="relative   flex w-full flex-col items-center justify-center gap-2.5 border-t border-[#AAA] p-3">
            {children}
        </div>
    );
}
