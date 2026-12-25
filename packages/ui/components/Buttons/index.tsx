import { cn } from "cn";
import { BigArrow, PureSmallArrow } from "@/ui/components/Icons";
import { Spinner } from "@/ui/components/Base/spinner";
import { ComponentProps, ReactNode, } from "react";
import NextLink from "next/link";


type ButtonProps = ComponentProps<"button"> & {
    children: string;
    className?: string;
    fullWidth?: boolean;
    theme?: keyof typeof arrowButtonStyles.theme;
    size?: keyof typeof arrowButtonStyles.size;
    icon?: ReactNode
    hasArrowIcon?: boolean
    loading?: boolean
    noStyle?: boolean
};

const arrowButtonStyles = {
    base: "flex cursor-pointer items-center justify-center",
    size: {
        xs: "w-fit gap-1 rounded-xs px-2 py-1 text-sm",
        small: "w-fit gap-2 rounded-sm px-3 py-2 text-lg",
        big: "gap-2 rounded-lg px-2 py-3 lg:gap-3 lg:p-3",
    },
    theme: {
        solid: "bg-primary-200 text-black",
        outline: "border border-black bg-primary-200 text-black",
        error: "bg-red-300 text-black [&_.icon]:fill-black"
    },
    fullWidth: {
        true: "w-full",
        false: "",
    },
} as const;

const arrowIcon = {
    small: <PureSmallArrow className="icon"/>,
    xs: <PureSmallArrow className="w-7 icon" />,
    big: <BigArrow className="icon" />

} as const

const spinnerBox = {
    xs: "w-7 h-3.5",
    small: "w-9 h-3.5",
    big: "w-11 h-4 lg:w-14",
} as const

const getIcon = (size: keyof typeof arrowIcon = "small") => arrowIcon[size]

const LoadingIcon = ({
    size,
    hasArrowIcon,
}: {
    size: keyof typeof arrowButtonStyles.size
    hasArrowIcon: boolean
}) =>
    hasArrowIcon ? (
        <span className={cn("flex items-center justify-center", spinnerBox[size])}>
            <Spinner />
        </span>
    ) : (
        <Spinner />
    )
type LinkProps = ButtonProps & ComponentProps<typeof NextLink>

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


function TransparentButton({
    className = "",
    ...props
}: ComponentProps<"button">) {
    return (
        <button
            type="button"
            className={cn(
                "flex w-full  text-gray-200  cursor-pointer items-center justify-center border border-gray-700 p-3 text-nowrap",
                className,
            )}

            {...props}
        />
    );
}

function Button({
    noStyle = false,    
    children,
    theme = "solid",
    size = "small",
    className = "",
    fullWidth = false,
    icon,
    hasArrowIcon = false,
    loading = false,
    ...props
}: ButtonProps) {
    return (
        <button
            className={cn(
                noStyle ? "" : getArrowStyle(size, theme, fullWidth),
                className,
            )}
            {...props}
            disabled={loading || props.disabled}
        >
            {children}
            {loading ? (
                <LoadingIcon size={size} hasArrowIcon={hasArrowIcon} />
            ) : hasArrowIcon ? (
                getIcon(size)
            ) : (
                icon
            )}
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
    hasArrowIcon = false,
    loading = false,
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
            {children}
            {loading ? (
                <LoadingIcon size={size} hasArrowIcon={hasArrowIcon} />
            ) : hasArrowIcon ? (
                getIcon(size)
            ) : (
                icon
            )}
        </NextLink>
    )
}


export { TransparentButton, Button, Link }
export type { ButtonProps }