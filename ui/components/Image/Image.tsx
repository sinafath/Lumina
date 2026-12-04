import imageLoader from "@/ui/lib/image-loder";
import NextImage from "next/image";
import type { ComponentProps } from "react";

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

async function Image({
  blurDataURL,
  placeholder,
  src,
  ...props
}: ComponentProps<typeof NextImage>) {
  if (src === "") {
    return null;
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

export default Image