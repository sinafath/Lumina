import { cn } from "@/ui/lib/utils";
import { hasChildren } from "@/ui/lib/type";
import Image from "../Image/Image";

type CardImageProps = {
  src?: string;
  alt: string;
  className?: string;
  sizes?: string;
};
type WrapperImage = hasChildren & {
    className?: string;

}
function CardImage({ src, alt, className, sizes }: CardImageProps) {
  return (
      <Image
        src={src}
        width={2000}
        height={2000}
        sizes={sizes}
        className={cn("h-60.75 w-full object-cover", className)}
        alt={alt}
      />
  );
}
const WrapperImage = ({className,children}:WrapperImage)=> (
      <div className={cn("border-t border-gray-400 p-3 lg:p-4", className)}>
    {children}
    </div>

)
export {WrapperImage}
export default CardImage;
