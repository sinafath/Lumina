"use server";

import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import sharp from "sharp";
import { randomUUID } from "crypto";

const s3 = new S3Client({
  region: process.env.S3_REGION, 
  endpoint: process.env.S3_ENDPOINT, 
  credentials: {
    accessKeyId: process.env.S3_ACCESS_KEY_ID!,
    secretAccessKey: process.env.S3_SECRET_ACCESS_KEY!,
  },
  forcePathStyle: true, 
});

const TARGET_WIDTHS = [384, 640, 1080, 1920];

export async function uploadImageAction(formData: FormData) {
  const file = formData.get("file") as File;
  if (!file) throw new Error("No file provided");
  
  const imageId = randomUUID();
  const inputBuffer = Buffer.from(await file.arrayBuffer());
  const metadata = await sharp(inputBuffer).metadata();

  await Promise.all(
    TARGET_WIDTHS.map(async (width) => {
      const buffer = await sharp(inputBuffer)
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: 80 })
        .toBuffer();

      const key = `uploads/${imageId}/${width}.webp`;

      await s3.send(
        new PutObjectCommand({
          Bucket: process.env.S3_BUCKET_NAME,
          Key: key,
          Body: buffer,
          ContentType: "image/webp",
        })
      );
    })
  );

  const storageKey = `uploads/${imageId}`;

  // 3. Save directly to YOUR EXISTING DB (adapt to your ORM/driver)
  /*
    -- Prisma example:
    const record = await db.image.create({
      data: { id: imageId, title, storageKey, availableWidths: widthsToGenerate }
    });
    );
  */

  return {
    success: true,
    imageId,
    storageKey,
  };
}