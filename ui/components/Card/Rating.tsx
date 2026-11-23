import { hasChildren } from "@/ui/lib/type";
import { cn } from "@/ui/lib/utils";

type RatingProps = hasChildren &{
    className?: string;
};

function Rating({ children, className }: RatingProps) {
    return <span className={cn(" min-w-fit text-primary-300", className)}>{children}</span>;
}

export default Rating;
