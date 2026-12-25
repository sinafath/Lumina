// components/minio-image-loader.ts
"use client";

export default function imageLoader({
  src,
  width,
}: {
  src: string;
  width: number;
}) {
  return `${process.env.NEXT_PUBLIC_STORAGE_CDN_URL}/${src}/${width}.avif`;
}