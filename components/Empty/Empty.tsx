import { cn } from "cn";

type EmptyProps = {
    className?: string;
};

export default function Empty({ className }: EmptyProps) {
    return <div className={cn(" xl:flex-[1_1_0%]", className)} />;
}