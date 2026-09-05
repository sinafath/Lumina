import type { ReactNode } from "react";

type ChildrenProps = {
    children: ReactNode;
};

export function RoundButton({ children }: ChildrenProps) {
    return (
        <div className="rounded-[1.5625rem] border border-[#EBEBEA]  flex items-center justify-center w-full h-full">
            {children}
        </div>
    );
}
