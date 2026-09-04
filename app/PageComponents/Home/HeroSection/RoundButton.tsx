import type { ReactNode } from "react";

type ChildrenProps = {
    children: ReactNode;
};

export function RoundButton({ children }: ChildrenProps) {
    return (
        <div className="rounded-[25px] border border-[#EBEBEA]  flex items-center justify-center w-full h-full">
            {children}
        </div>
    );
}
