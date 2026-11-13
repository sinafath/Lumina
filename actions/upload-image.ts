"use server";

import { PutObjectCommand } from "@aws-sdk/client-s3";
import sharp from "sharp";
import { randomUUID } from "crypto";
import s3 from "@/database/lib/storage";

const TARGET_WIDTHS = [384, 640, 1080, 1920];

async function uploadImage(file: File) {
  if (!file) throw new Error("No file provided");

  const imageId = randomUUID();
  const inputBuffer = Buffer.from(await file.arrayBuffer());

  await Promise.all(
    TARGET_WIDTHS.map(async (width) => {
      const buffer = await sharp(inputBuffer)
        .resize({ width, withoutEnlargement: true })
        .avif({ quality: 75})
        .toBuffer();

      const key = `uploads/${imageId}/${width}.avif`;

      await s3.send(
        new PutObjectCommand({
          Bucket: process.env.S3_BUCKET_NAME,
          Key: key,
          Body: buffer,
          ContentType: "image/avif",
        })
      );
    })
  );

  const storageKey = `uploads/${imageId}`;

  return {
    success: true,
    imageId,
    storageKey,
  };
}

export default uploadImage;
