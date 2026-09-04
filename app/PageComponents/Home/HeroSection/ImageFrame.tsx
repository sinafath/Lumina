import type { ReactNode } from "react";

type ChildrenProps = {
    children: ReactNode;
};

export function ImageFrame({ children }: ChildrenProps) {
    return <div className="h-36 md:h-full  w-full relative">{children}</div>;
}
