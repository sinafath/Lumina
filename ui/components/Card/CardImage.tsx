import { cn } from "@/ui/lib/utils";
import Image from "next/image";
import { getCurrentDictionary } from "@/ui/lib/i18n/dictionaries";
import { hasChildren } from "@/ui/lib/type";

type CardImageProps = {
  src: string;
  alt: string;
  imageClassName?: string;
};
type WrapperImage = hasChildren & {
    className?: string;

}
async function CardImage({ src, alt, imageClassName }: CardImageProps) {
  const { dictionary } = await getCurrentDictionary();
  
  return (
      <Image
        src={src}
        width={2000}
        height={2000}
        className={cn("h-60.75 w-full object-cover", imageClassName)}
        alt={alt === "image 3" ? dictionary.common.image3 : alt}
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
