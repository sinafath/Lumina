import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { DetailsRow } from "@/ui/components/Card";

type HeaderRowProps = {
    children: ReactNode;
    className?: string;
};

function HeaderRow({ children, className }: HeaderRowProps) {
    return (
        <DetailsRow className={cn(`p-3 lg:p-4 border-[#AAA] 
            lg:pb-3 border-0 border-b 
        lg:border lg:border-b-0 lg:border-s-0`, className)}>
            {children}
        </DetailsRow>
    );
}

export default HeaderRow;
