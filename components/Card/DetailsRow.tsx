import type { ReactNode } from "react";

type DetailsRowProps = {
    children: ReactNode;
};

function DetailsRow({ children }: DetailsRowProps) {
    return <div className="flex w-full flex-row items-start justify-between">{children}</div>;
}

export default DetailsRow;
