import { cn } from "@/ui/lib/utils";
import Image from "next/image";

type CardImageProps = {
    src: string;
    alt: string;
    className?: string;
    imageClassName?:string
};

function CardImage({ src, alt, className,imageClassName }: CardImageProps) {
    return (
        <div className={cn("border-t border-gray-400 p-3 lg:p-4", className)}>
            <Image src={src} width={2000} height={2000} 
            className={cn("h-60.75 w-full object-cover", imageClassName)} alt={alt} />
        </div>
    );
}

export default CardImage;
