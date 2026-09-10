import { cn } from "@/lib/utils";

type MetadataProps = {
    children: string;
    className?: string;
};

function Metadata({ children, className }: MetadataProps) {
    return <p className={cn("text-base text-[#EBEBEA]", className)}>{children}</p>;
}

export default Metadata;
