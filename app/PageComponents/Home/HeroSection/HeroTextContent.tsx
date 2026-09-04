import type { ReactNode } from "react";

type ChildrenProps = {
    children: ReactNode;
};

export function HeroTextContent({ children }: ChildrenProps) {
    return (
        <div className="flex w-full md:border-e md:border-[#AAA]  flex-col items-start gap-3 p-3">
            {children}
        </div>
    );
}
