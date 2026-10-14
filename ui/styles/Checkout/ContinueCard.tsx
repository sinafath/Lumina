import { cn } from "@/lib/utils";
import ArrowButton from "@/ui/components/Buttons/ArrowButton";
import type { ComponentProps, ComponentPropsWithoutRef } from "react";

function Card({
    className = "",
    ...props
}: ComponentPropsWithoutRef<"div">) {
    return (
        <div
            className={cn(
                "flex w-full flex-col items-start gap-3 bg-[#E8C670] p-4",
                className,
            )}
            {...props}
        />
    );
}

function TotalRow({
    className = "",
    ...props
}: ComponentPropsWithoutRef<"div">) {
    return (
        <div className={cn("flex w-33 items-center", className)} {...props} />
    );
}

function TotalLabelContainer({
    className = "",
    ...props
}: ComponentPropsWithoutRef<"div">) {
    return (
        <div
            className={cn("flex w-16 shrink-0 items-center", className)}
            {...props}
        />
    );
}

function TotalLabel({
    className = "",
    ...props
}: ComponentPropsWithoutRef<"p">) {
    return (
        <p className={cn("w-fit text-2xl text-[#333]", className)} {...props} />
    );
}

function TotalValueContainer({
    className = "",
    ...props
}: ComponentPropsWithoutRef<"div">) {
    return (
        <div
            className={cn(
                "flex w-fit items-center justify-center text-nowrap",
                className,
            )}
            {...props}
        />
    );
}

function TotalValue({
    className = "",
    ...props
}: ComponentPropsWithoutRef<"p">) {
    return (
        <p className={cn("w-fit text-base text-[#333]", className)} {...props} />
    );
}

function Details({
    className = "",
    ...props
}: ComponentPropsWithoutRef<"div">) {
    return (
        <div
            className={cn("flex w-full flex-col items-start gap-2", className)}
            {...props}
        />
    );
}

function CancellationText({
    className = "",
    ...props
}: ComponentPropsWithoutRef<"p">) {
    return (
        <p
            className={cn("w-full text-base text-[#1A1A1A]", className)}
            {...props}
        />
    );
}

function ActionContainer({
    className = "",
    ...props
}: ComponentPropsWithoutRef<"div">) {
    return (
        <div
            className={cn(
                "flex w-fit flex-col items-start justify-center gap-3",
                className,
            )}
            {...props}
        />
    );
}

function ContinueButton({
    className = "",
    ...props
}: ComponentProps<typeof ArrowButton>) {
    return (
        <ArrowButton
            className={className}
            theme="outline"
            fullWidth
            {...props}
        />
    );
}

export {
    ActionContainer,
    CancellationText,
    Card,
    ContinueButton,
    Details,
    TotalLabel,
    TotalLabelContainer,
    TotalRow,
    TotalValue,
    TotalValueContainer,
};
