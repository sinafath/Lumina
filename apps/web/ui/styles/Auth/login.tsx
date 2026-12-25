import { cn } from "@/ui/lib/utils";
import type { ComponentProps } from "react";

function AuthPage({
    className = "",
    ...props
}: ComponentProps<"div">) {
    return (
        <div
            className={cn(
                "relative auth-layout flex h-full w-full flex-col items-center justify-center border border-gray-400 border-t-0 sm:flex-row sm:justify-center sm:overflow-hidden sm:p-4",
                className,
            )}
            {...props}
        />
    );
}

function ImagePanel({
    className = "",
    ...props
}: ComponentProps<"div">) {
    return (
        <div
            className={cn(
                "h-55.5 flex flex-none w-full overflow-hidden p-3 sm:absolute sm:mb-0 sm:h-full sm:p-4",
                className,
            )}
            {...props}
        />
    );
}

function ImageViewport({
    className = "",
    ...props
}: ComponentProps<"div">) {
    return (
        <div
            className={cn(
                "relative h-full w-full overflow-hidden",
                className,
            )}
            {...props}
        />
    );
}

function FormCard({
    className = "",
    ...props
}: ComponentProps<"div">) {
    return (
        <div
            className={cn(
                "z-10 flex w-full shrink-0 flex-col items-start gap-4  border-t border-t-gray-400 bg-black p-3 sm:w-95 sm:border sm:border-gray-400 sm:p-4",
                className,
            )}
            {...props}
        />
    );
}

function FormContent({
    className = "",
    ...props
}: ComponentProps<"div">) {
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
}: ComponentProps<"p">) {
    return (
        <p
            className={cn("w-fit text-[28px] text-[#FFF] ", className)}
            {...props}
        />
    );
}

function FieldGroup({
    className = "",
    ...props
}: ComponentProps<"div">) {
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
}: ComponentProps<"div">) {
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
}: ComponentProps<"p">) {
    return (
        <p
            className={cn(" text-gray-200 ", className)}
            {...props}
        />
    );
}

function ForgotPassword({
    className = "",
    ...props
}: ComponentProps<"p">) {
    return (
        <p
            className={cn("w-full text-end  text-primary-200 ", className)}
            {...props}
        />
    );
}




function SocialRow({
    className = "",
    ...props
}: ComponentProps<"div">) {
    return (
        <div className={cn("flex w-full items-center gap-2", className)} {...props} />
    );
}

function SocialButton({
    className = "",
    ...props
}: ComponentProps<"button">) {
    return (
        <button
            type="button"
            className={cn(
                "flex w-full text-gray-200  cursor-pointer items-center justify-center border border-gray-700 p-3 text-nowrap",
                className,
            )}
            {...props}
        />
    );
}

function FooterText({
    className = "",
    ...props
}: ComponentProps<"p">) {
    return (
        <p
            className={cn("w-fit flex gap-1  text-gray-200", className)}
            {...props}
        />
    );
}

function FooterLink({
    className = "",
    ...props
}: ComponentProps<"span">) {
    return (
        <span
            className={cn("inline text-base text-primary-200 ", className)}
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
