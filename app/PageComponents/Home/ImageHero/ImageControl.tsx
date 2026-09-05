import type { ReactNode } from "react";

type ChildrenProps = {
    children: ReactNode;
};

export function ImageControl({ children }: ChildrenProps) {
    return (
        <div className="absolute start-6 top-6 lg:start-[2.375rem] lg:top-auto lg:bottom-[2.5rem]  h-[1.5625rem] w-[1.5625rem] md:w-[2.5rem] md:h-[2.5rem] flex items-center justify-center">
            {children}
        </div>
    );
}
