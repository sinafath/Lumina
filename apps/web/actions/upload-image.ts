"use server";

import { withObservability } from "@/database/lib/observability/with-observability";

// use it for uploading images to S3 and generating thumbnails and resized versions
// it is not used in the frontend. you should create assignUploadedImage and use that to assign the uploaded image to an experience or category

import { PutObjectCommand } from "@aws-sdk/client-s3";
import sharp from "sharp";
import { randomUUID } from "crypto";
import s3 from "@/database/lib/storage";
import { requireAuth } from "@/database/lib/sessions/user-session";

const TARGET_WIDTHS = [384, 640, 1080, 1920];
const THUMBNAIL_WIDTH = 320;
const MAX_UPLOAD_SIZE_BYTES = 19_000_000;

async function uploadImageImpl(file: File) {
  await requireAuth();
  if (!file) throw new Error("No file provided");
  if (file.size > MAX_UPLOAD_SIZE_BYTES) {
    throw new Error("Image must be smaller than 19 MB");
  }

  const imageId = randomUUID();
  const storageKey = `uploads/${imageId}`;
  const inputBuffer = Buffer.from(await file.arrayBuffer());

  await Promise.all(
    [
      ...TARGET_WIDTHS.map(async (width) => {
        const buffer = await sharp(inputBuffer)
          .resize({ width, withoutEnlargement: true })
          .avif({ quality: 75 })
          .toBuffer();

        await s3.send(
          new PutObjectCommand({
            Bucket: process.env.S3_BUCKET_NAME,
            Key: `${storageKey}/${width}.avif`,
            Body: buffer,
            ContentType: "image/avif",
          }),
        );
      }),
      sharp(inputBuffer)
        .resize({ width: THUMBNAIL_WIDTH, withoutEnlargement: true })
        .avif({ quality: 75 })
        .toBuffer()
        .then((buffer) =>
          s3.send(
            new PutObjectCommand({
              Bucket: process.env.S3_BUCKET_NAME,
              Key: `${storageKey}/thumbnail.avif`,
              Body: buffer,
              ContentType: "image/avif",
            }),
          ),
        ),
    ],
  );

  return {
    success: true,
    imageId,
    storageKey,
    thumbnailUrl: `${storageKey}/thumbnail.avif`,
  };
}

export const uploadImage = withObservability(
  { module: "upload-image", operation: "uploadImage", layer: "action" },
  uploadImageImpl,
);

export default uploadImage;
