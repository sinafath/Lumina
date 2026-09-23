import { cn } from "@/lib/utils";

type CardImageProps = {
    src: string;
    alt: string;
    className?: string;
    ImageClassName?:string
};

function CardImage({ src, alt, className,ImageClassName }: CardImageProps) {
    return (
        <div className={cn("border-t border-[#AAA] p-3 lg:p-4", className)}>
            <img src={src} className={cn("h-[15.1875rem] w-full object-cover", ImageClassName)} alt={alt} />
        </div>
    );
}

export default CardImage;
