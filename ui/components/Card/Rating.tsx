import { cn } from "@/ui/lib/utils";

type RatingProps = {
    children: string;
    className?: string;
};

function Rating({ children, className }: RatingProps) {
    return <span className={cn("  text-[#F4B942]", className)}>{children}</span>;
}

export default Rating;
