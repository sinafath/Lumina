import { cn } from "@/lib/utils";

type ArrowProps = {
    className?: { svg?: string, path?: string };
};

function PureBigArrow({ className = {} }: ArrowProps) {
    const { svg, path } = className;
    return (
        <svg
            width="57"
            height="15"
            viewBox="0 0 57 15"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={cn("w-14 ", svg)}
        >
            <path
                d="M56.7071 8.07106C57.0976 7.68054 57.0976 7.04737 56.7071 6.65685L50.3432 0.292885C49.9526 -0.0976396 49.3195 -0.0976396 48.9289 0.292885C48.5384 0.683409 48.5384 1.31657 48.9289 1.7071L54.5858 7.36395L48.9289 13.0208C48.5384 13.4113 48.5384 14.0445 48.9289 14.435C49.3195 14.8255 49.9526 14.8255 50.3432 14.435L56.7071 8.07106ZM0 7.36395L0 8.36395H56V7.36395V6.36395H0L0 7.36395Z"
                className={cn("fill-[#1A1A1A]", path)}
            />
        </svg>
    )
}

function BigArrow() {
    return (
        <>
            <PureBigArrow className={{ svg: "hidden lg:block" }} />
            <PureMediumArrow className={{ svg: "lg:hidden" }} />
        </>

    );
}
function MediumArrow({ className = {} }: ArrowProps) {
    const { svg, path } = className;
    const classNameProps = (class_name: string) => ({
        svg: cn(class_name, svg),
        path: cn("fill-[#E8C670]", path)
    });
    return (
        <>
            <PureMediumArrow className={{ ...classNameProps("hidden lg:block") }} />
            <PureSmallArrow className={{ ...classNameProps("lg:hidden") }} />
        </>

    );
}

function PureMediumArrow({ className = {} }: ArrowProps) {
    const { svg, path } = className;
    return (
        <svg
            width="45"
            height="15"
            viewBox="0 0 45 15"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={svg}

        >
            <path
                d="M44.7071 8.07106C45.0976 7.68054 45.0976 7.04737 44.7071 6.65685L38.3431 0.292885C37.9526 -0.0976396 37.3195 -0.0976396 36.9289 0.292885C36.5384 0.683409 36.5384 1.31657 36.9289 1.7071L42.5858 7.36395L36.9289 13.0208C36.5384 13.4113 36.5384 14.0445 36.9289 14.435C37.3195 14.8255 37.9526 14.8255 38.3431 14.435L44.7071 8.07106ZM0 7.36395L0 8.36395H44V7.36395V6.36395H0L0 7.36395Z"
                className={cn("fill-[#1A1A1A]", path)}
            />
        </svg>)
}

function PureSmallArrow({ className = {} }: ArrowProps) {
    const { svg, path } = className;
    return (
        <svg
            width="37"
            height="15"
            viewBox="0 0 37 15"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={cn("w-9 relative ", svg)}
        >
            <path
                d="M36.7071 8.07106C37.0976 7.68054 37.0976 7.04737 36.7071 6.65685L30.3431 0.292885C29.9526 -0.0976396 29.3195 -0.0976396 28.9289 0.292885C28.5384 0.683409 28.5384 1.31657 28.9289 1.7071L34.5858 7.36395L28.9289 13.0208C28.5384 13.4113 28.5384 14.0445 28.9289 14.435C29.3195 14.8255 29.9526 14.8255 30.3431 14.435L36.7071 8.07106ZM0 7.36395L0 8.36395H36V7.36395V6.36395H0L0 7.36395Z"
                className={cn("fill-[#1A1A1A]", path)}
            />
        </svg>
    );

}
export { PureSmallArrow, BigArrow, MediumArrow, PureBigArrow }