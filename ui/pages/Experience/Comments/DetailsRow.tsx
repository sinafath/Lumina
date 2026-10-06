import type { ReactNode } from "react";
import { DetailsRow as SharedDetailsRow } from "@/ui/components/Card";

type DetailsRowProps = {
    children: ReactNode;
};

function DetailsRow({ children }: DetailsRowProps) {
    return (
        <SharedDetailsRow className="p-4 border-[#AAA] pb-3 border-0 border-b lg:border lg:border-b-0 lg:border-s-0">
            {children}
        </SharedDetailsRow>
    );
}

export default DetailsRow;
