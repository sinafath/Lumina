import type { ReactNode } from "react";

type ChildrenProps = {
    children: ReactNode;
};

export function ImageControl({ children }: ChildrenProps) {
    return (
        <div className="absolute left-6 top-6 h-[1.5625rem] w-[1.5625rem] flex items-center justify-center">
            {children}
        </div>
    );
}
