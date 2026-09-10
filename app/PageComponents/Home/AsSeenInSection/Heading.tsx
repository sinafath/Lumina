import  { H2Props,H2 } from "@/components/Titltes";

export function Heading({ className = "", ...props }: H2Props) {
    return (
        <H2
            className={`flex h-[43px] lg:h-[60px] w-full items-center justify-center px-3 ${className}`}
            {...props}
        />
    );
}

export default Heading