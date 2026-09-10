import { cn } from "@/lib/utils";

type CardImageProps = {
    src: string;
    alt: string;
    className?: string;
};

function CardImage({ src, alt, className }: CardImageProps) {
    return (
        <div className={cn("border-t border-[#AAA] p-3 lg:p-4", className)}>
            <img src={src} className="h-[283px] w-full object-cover" alt={alt} />
        </div>
    );
}

export default CardImage;
