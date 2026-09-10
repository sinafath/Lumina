import type { ReactNode } from "react";

type ChildrenProps = {
    children: ReactNode;
};

export function ContentColumn({ children }: ChildrenProps) {
    return <div className="md:basis-1/2">{children}</div>;
}
