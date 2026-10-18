import { cn } from "@/ui/lib/utils";

type MetadataProps = {
    children: string;
    className?: string;
};

function Metadata({ children, className }: MetadataProps) {
    return <p className={cn("  text-[#EBEBEA]", className)}>{children}</p>;
}

export default Metadata;
