
import { cn } from "@/ui/lib/utils";


type CardDetailsProps = {
    children: React.ReactNode;
    className?: string;
};

function CardDetails({ children, className }: CardDetailsProps) {
    return (
        <div className={cn(`flex flex-col items-start
         justify-between gap-1 p-3 lg:gap-2 lg:p-4`, className)}>
            {children}
        </div>
    );
}

export default CardDetails;
