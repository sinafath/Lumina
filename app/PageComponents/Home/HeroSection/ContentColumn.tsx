import type { ReactNode } from "react";

type ChildrenProps = {
    children: ReactNode;
};

export function ContentColumn({ children }: ChildrenProps) {
    return <div className="w-full">{children}</div>;
}
