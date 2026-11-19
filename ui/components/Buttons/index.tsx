import { cn } from "cn";
import { BigArrow, PureSmallArrow } from "@/ui/components/Icons";
import { ComponentProps, ReactNode, } from "react";
import NextLink from "next/link";

function TransparentButton({
    className = "",
    ...props
}: ComponentProps<"button">) {
    return (
        <button
            type="button"
            className={cn(
                "flex w-full  text-[#EBEBEA]  cursor-pointer items-center justify-center border border-[#666] p-3 text-nowrap",
                className,
            )}
            {...props}
        />
    );
}
const arrowButtonStyles = {
    base: "flex cursor-pointer items-center justify-center",
    size: {
        xs: "w-fit gap-1 rounded-sm px-2 py-1 text-sm",
        small: "w-fit gap-2 rounded-sm px-3 py-2 text-lg",
        big: "gap-2 rounded-lg px-2 py-3 lg:gap-3 lg:p-3",
    },
    theme: {
        solid: "bg-primary-200 text-black",
        outline: "border border-black bg-primary-200 text-black",
        error: "bg-red-500 text-white"
    },
    fullWidth: {
        true: "w-full",
        false: "",
    },
} as const;
type LinkProps =ButtonProps & ComponentProps<typeof NextLink>

const getArrowStyle = (
    size: keyof typeof arrowButtonStyles.size,
    theme: keyof typeof arrowButtonStyles.theme,
    fullWidth: boolean
) => [
        arrowButtonStyles.base,
        arrowButtonStyles.size[size],
        arrowButtonStyles.theme[theme],
        arrowButtonStyles.fullWidth[fullWidth ? "true" : "false"],
    ];

type ButtonProps = ComponentProps<"button"> & {
    children: string;
    className?: string;
    fullWidth?: boolean;
    theme?: keyof typeof arrowButtonStyles.theme;
    size?: keyof typeof arrowButtonStyles.size;
    icon: ReactNode
};
type ArrowButtonProps = Omit<ButtonProps, "icon">
type ArrowLinkProps = Omit<LinkProps, "icon">

function Button({
    children,
    theme = "solid",
    size = "small",
    className = "",
    fullWidth = false,
    icon
}: ButtonProps) {
    return (
        <button
            className={cn(
                getArrowStyle(size, theme, fullWidth),
                className,
            )}
        >
            {children}
            {icon}
        </button>
    )
}
function Link({
    children,
    theme = "solid",
    size = "small",
    className = "",
    fullWidth = false,
    icon,
    ...props
}: LinkProps) {
    return (
        <NextLink
            className={cn(
                getArrowStyle(size, theme, fullWidth),
                className,
            )}
            {...props}
        >
            <>
                {children}
                {icon}
            </>
        </NextLink>
    )
}
function ArrowLink({ size, children, ...props }: ArrowLinkProps){
    return   <Button
            {...props}
            icon={size === "small" ? <PureSmallArrow /> : <BigArrow />
            }
        >
            {children}
        </Button>
}
function ArrowButton({ size, children, ...props }: ArrowButtonProps) {
    return (
        <Button
            {...props}
            icon={size === "small" ? <PureSmallArrow /> : <BigArrow />
            }
        >
            {children}
        </Button>
    );
}

export { TransparentButton,ArrowLink,Link }
export default ArrowButton
export type { ArrowButtonProps,ArrowLinkProps }