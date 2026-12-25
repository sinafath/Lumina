import { cn } from "cn";

type EmptyProps = {
    className?: string;
};

 function Empty({ className }: EmptyProps) {
    return <div className={cn("xl:col-span-1", className)} />;
}

export default Empty;