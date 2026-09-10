import type { ReactNode } from "react";

type ChildrenProps = {
    children: ReactNode;
};

export function HeroTextContent({ children }: ChildrenProps) {
    return (
        <div className="flex lg:py-0  lg:px-4 lg:h-[25.9375rem] lg:flex-col lg:justify-center lg:items-start lg:gap-4      w-full md:border-e md:border-[#AAA]  flex-col items-start gap-3 p-3">
            {children}
        </div>
    );
}
