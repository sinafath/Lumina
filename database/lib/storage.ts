import "server-only";
import { S3Client } from "@aws-sdk/client-s3";

if (
  !process.env.S3_REGION?.trim() ||
  !process.env.S3_ACCESS_KEY_ID?.trim() ||
  !process.env.S3_SECRET_ACCESS_KEY?.trim()
) {
  throw new Error("Missing storage environment variables");
}

const s3 = new S3Client({
  region: process.env.S3_REGION,
  endpoint: process.env.S3_ENDPOINT || undefined,
  credentials: {
    accessKeyId: process.env.S3_ACCESS_KEY_ID,
    secretAccessKey: process.env.S3_SECRET_ACCESS_KEY,
  },
  forcePathStyle: true,
});

export default s3;