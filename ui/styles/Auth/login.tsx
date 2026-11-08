import { cn } from "@/ui/lib/utils";
import type { ComponentPropsWithoutRef } from "react";

function AuthPage({
    className = "",
    ...props
}: ComponentPropsWithoutRef<"div">) {
    return (
        <div
            className={cn(
                "relative flex h-full w-full flex-col items-center justify-center border border-[#AAA] border-t-0 sm:flex-row sm:justify-center sm:overflow-hidden sm:p-4",
                className,
            )}
            {...props}
        />
    );
}

function ImagePanel({
    className = "",
    ...props
}: ComponentPropsWithoutRef<"div">) {
    return (
        <div
            className={cn(
                "h-auto flex flex-1 w-full overflow-hidden p-3 sm:absolute sm:mb-0 sm:h-full sm:p-4",
                className,
            )}
            {...props}
        />
    );
}

function ImageViewport({
    className = "",
    ...props
}: ComponentPropsWithoutRef<"div">) {
    return (
        <div
            className={cn(
                "relative h-49.5 w-full overflow-hidden sm:h-full",
                className,
            )}
            {...props}
        />
    );
}

function FormCard({
    className = "",
    ...props
}: ComponentPropsWithoutRef<"div">) {
    return (
        <div
            className={cn(
                "z-10 flex w-full shrink-0 flex-col items-start gap-4  border-t border-t-[#AAA] bg-[#000] p-3 sm:w-95 sm:border sm:border-[#AAA] sm:p-4",
                className,
            )}
            {...props}
        />
    );
}

function FormContent({
    className = "",
    ...props
}: ComponentPropsWithoutRef<"div">) {
    return (
        <div
            className={cn("flex w-full flex-col items-start gap-3 sm:gap-4", className)}
            {...props}
        />
    );
}

function FormTitle({
    className = "",
    ...props
}: ComponentPropsWithoutRef<"p">) {
    return (
        <p
            className={cn("w-fit text-[28px] text-[#FFF] font-googleSans", className)}
            {...props}
        />
    );
}

function FieldGroup({
    className = "",
    ...props
}: ComponentPropsWithoutRef<"div">) {
    return (
        <div
            className={cn("flex w-full flex-col  pb-1 items-start gap-2 sm:gap-4", className)}
            {...props}
        />
    );
}


function RememberRow({
    className = "",
    ...props
}: ComponentPropsWithoutRef<"div">) {
    return (
        <div
            className={cn("flex w-full items-start justify-between", className)}
            {...props}
        />
    );
}

function RememberText({
    className = "",
    ...props
}: ComponentPropsWithoutRef<"p">) {
    return (
        <p
            className={cn("text-base text-[#EBEBEA] font-googleSans", className)}
            {...props}
        />
    );
}

function ForgotPassword({
    className = "",
    ...props
}: ComponentPropsWithoutRef<"p">) {
    return (
        <p
            className={cn("w-full text-end text-base text-[#F3C95E] font-googleSans", className)}
            {...props}
        />
    );
}




function SocialRow({
    className = "",
    ...props
}: ComponentPropsWithoutRef<"div">) {
    return (
        <div className={cn("flex w-full items-center gap-2", className)} {...props} />
    );
}

function SocialButton({
    className = "",
    ...props
}: ComponentPropsWithoutRef<"button">) {
    return (
        <button
            type="button"
            className={cn(
                "flex w-full text-base text-[#EBEBEA]  cursor-pointer items-center justify-center border border-[#666] p-3 text-nowrap",
                className,
            )}
            {...props}
        />
    );
}

function FooterText({
    className = "",
    ...props
}: ComponentPropsWithoutRef<"p">) {
    return (
        <p
            className={cn("w-fit flex gap-1 text-base font-googleSans text-[#EBEBEA]", className)}
            {...props}
        />
    );
}

function FooterLink({
    className = "",
    ...props
}: ComponentPropsWithoutRef<"span">) {
    return (
        <span
            className={cn("inline text-base text-[#F3C95E] font-googleSans", className)}
            {...props}
        />
    );
}

export {
    AuthPage,
    FieldGroup,
    FooterLink,
    FooterText,
    ForgotPassword,
    FormCard,
    FormContent,
    FormTitle,
    ImagePanel,
    ImageViewport,
    RememberRow,
    RememberText,
    SocialButton,
    SocialRow,
};
