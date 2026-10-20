import type { ReactNode } from "react";
import { cn } from "@/ui/lib/utils";
import { DetailsRow } from "@/ui/components/Card";

type SectionHeaderProps = {
    children: ReactNode;
    className?: string;
};

function SectionHeader({ children, className }: SectionHeaderProps) {
    return (
        <DetailsRow className={cn(`p-3 lg:p-4 border-gray-400 
            lg:pb-3 border-0 border-b 
        lg:border lg:border-b-0 lg:border-s-0`, className)}>
            {children}
        </DetailsRow>
    );
}

export default SectionHeader;
