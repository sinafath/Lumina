import { cn } from "@/lib/utils";
import Image from "next/image";

type CardImageProps = {
    src: string;
    alt: string;
    className?: string;
    ImageClassName?:string
};

function CardImage({ src, alt, className,ImageClassName }: CardImageProps) {
    return (
        <div className={cn("border-t border-[#AAA] p-3 lg:p-4", className)}>
            <Image src={src} width={2000} height={2000} className={cn("h-60.75 w-full object-cover", ImageClassName)} alt={alt} />
        </div>
    );
}

export default CardImage;
