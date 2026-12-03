// components/minio-image-loader.ts
"use client";

export default function imageLoader({
  src,
  width,
}: {
  src: string;
  width: number;
}) {
  const cdnBase = process.env.NEXT_PUBLIC_STORAGE_CDN_URL; 
  console.log(`${cdnBase}/${src}/${width}.avif`)
  return `${cdnBase}/${src}/${width}.avif`;
}