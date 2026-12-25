import imageLoader from "@/ui/lib/image-loader";
import NextImage from "next/image";
import type { ComponentProps } from "react";
import { Lumina } from "@/ui/components/Icons";
import { cn } from "@/ui/lib/utils";

async function getThumbnailDataUrl(
  src: string,
): Promise<`data:image/avif;base64,${string}` | undefined> {
  const cdnBase = process.env.NEXT_PUBLIC_STORAGE_CDN_URL?.replace(/\/$/, "");
  if (
    !cdnBase ||
    !/^uploads\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(
      src,
    )
  ) {
    return undefined;
  }

  const response = await fetch(`${cdnBase}/${src}/thumbnail.avif`, {
    cache: "force-cache",
  });

  if (!response.ok) {
    throw new Error(
      `Could not load image thumbnail for "${src}": ${response.status} ${response.statusText}`,
    );
  }

  const thumbnail = Buffer.from(await response.arrayBuffer());
  return `data:image/avif;base64,${thumbnail.toString("base64")}`;
}

type ImageProps = Omit<ComponentProps<typeof NextImage>, "src"> & {
  src?: ComponentProps<typeof NextImage>["src"];
};

async function Image({
  blurDataURL,
  placeholder,
  src,
  ...props
}: ImageProps) {
  if (!src) {
    const { width, height, fill, className, style, alt } = props;
    return (
      <div
        role="img"
        aria-label={alt}
        className={cn(
          "flex items-center justify-center overflow-hidden rounded-[inherit] bg-gray-300 text-gray-400",
          fill ? "absolute inset-0" : undefined,
          className,
        )}
        style={
          fill
            ? style
            : {
                aspectRatio:
                  width && height ? `${width} / ${height}` : undefined,
                width: "100%",
                maxWidth: "100%",
                ...style,
              }
        }
      >
          <Lumina />
      </div>
    );
  }

  const thumbnailDataURL =
    typeof src === "string" ? await getThumbnailDataUrl(src) : undefined;
  const generatedBlurDataURL = blurDataURL ?? thumbnailDataURL;

  return (
    <NextImage
      loader={imageLoader}
      src={src}
      blurDataURL={generatedBlurDataURL}
      placeholder={
        placeholder ?? thumbnailDataURL ?? (blurDataURL ? "blur" : undefined)
      }
      {...props}
    />
  );
}

export default Image;