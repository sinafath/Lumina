import type { ReactNode } from "react";

type ChildrenProps = {
    children: ReactNode;
};

export function Container({ children, }: ChildrenProps) {
    return (
        <div className="flex w-full md:flex-row flex-col justify-center border border-[#AAA] border-t-0 border-b-0 ">
            {children}
        </div>
    );
}
