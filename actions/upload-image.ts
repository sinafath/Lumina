
import {  PutObjectCommand } from "@aws-sdk/client-s3";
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
export default  uploadImage