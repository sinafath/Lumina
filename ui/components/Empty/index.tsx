import { cn } from "cn";

type EmptyProps = {
    className?: string;
};

 function Empty({ className }: EmptyProps) {
    return <div className={cn(" xl:flex-[1_1_0%]", className)} />;
}

export default Empty;