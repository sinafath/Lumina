// components/minio-image-loader.ts
"use client";

export default function imageLoader({
  src,
  width,
}: {
  src: string; // The storageKey saved in your DB, e.g. "uploads/xyz-123"
  width: number;
}) {
  const cdnBase = process.env.NEXT_PUBLIC_STORAGE_CDN_URL; 
  // e.g. "https://s3.yourclientdomain.com/media"
  console.log(`${cdnBase}/${src}/${width}.avif`)
  return `${cdnBase}/${src}/${width}.avif`;
}