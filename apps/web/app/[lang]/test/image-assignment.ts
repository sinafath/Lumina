"use server";

import {
  DeleteObjectsCommand,
  ListObjectsV2Command,
} from "@aws-sdk/client-s3";
import { revalidateTag } from "next/cache";
import {
  revalidateRepositoryCache,
} from "@/database/lib/cache/cache-tags";
import s3 from "@/database/lib/storage";
import prisma from "@/database/prisma/prisma";
import { z } from "zod";
import { revalidateExperienceCache } from "@/database/lib/cache/experience";

const assignmentSchema = z.object({
  storageKey: z.string().regex(/^uploads\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i),
  alt: z.string().trim().max(500),
  targetType: z.enum(["experience", "category"]),
  targetId: z.number().int().positive(),
});

export async function getImageAssignmentOptions() {
  const [experiences, categories] = await Promise.all([
    prisma.experience.findMany({
      select: {
        id: true,
        slug: true,
        translations: { select: { language: true, title: true } },
      },
      orderBy: { id: "asc" },
    }),
    prisma.category.findMany({
      select: {
        id: true,
        slug: true,
        translations: { select: { language: true, name: true } },
      },
      orderBy: { id: "asc" },
    }),
  ]);

  return { experiences, categories };
}

export async function assignUploadedImage(input: {
  storageKey: string;
  alt: string;
  targetType: "experience" | "category";
  targetId: number;
}) {
  const parsed = assignmentSchema.safeParse(input);
  if (!parsed.success) {
    throw new Error(parsed.error.issues[0]?.message ?? "Invalid image assignment.");
  }
  const { storageKey, alt, targetType, targetId } = parsed.data;
  const image = await prisma.image.create({
    data: {
      url: storageKey,
      alt: alt || null,
      ...(targetType === "experience"
        ? { experience: { connect: { id: targetId } } }
        : { category: { connect: { id: targetId } } }),
    },
    select: { id: true },
  });

  if (targetType === "experience") {
    revalidateExperienceCache(targetId);
    const experience = await prisma.experience.findUnique({
      where: { id: targetId },
      select: { slug: true },
    });
    if (experience?.slug) {
      revalidateTag(experience.slug, "max");
    }
  }
  revalidateRepositoryCache("experiences", "categories");

  return { success: true, imageId: image.id };
}

export async function getGalleryImages() {
  const images = await prisma.image.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      experience: {
        select: {
          slug: true,
          translations: { select: { title: true }, take: 1 },
        },
      },
      category: {
        select: {
          slug: true,
          translations: { select: { name: true }, take: 1 },
        },
      },
    },
  });

  return images.map((image) => ({
    ...image,
    thumbnailUrl: `${image.url}/thumbnail.avif`,
  }));
}

export async function deleteGalleryImage(id: number) {
  if (!Number.isInteger(id) || id <= 0) {
    throw new Error("Invalid image id.");
  }

  const image = await prisma.image.findUnique({
    where: { id },
    select: {
      id: true,
      url: true,
      experience: { select: { id: true } },
      category: { select: { id: true } },
    },
  });
  if (!image) {
    throw new Error("Image not found.");
  }

  if (/^uploads\/[0-9a-f-]{36}$/i.test(image.url)) {
    const listed = await s3.send(
      new ListObjectsV2Command({
        Bucket: process.env.S3_BUCKET_NAME,
        Prefix: `${image.url}/`,
      }),
    );
    const objects =
      listed.Contents?.flatMap((object) =>
        object.Key ? [{ Key: object.Key }] : [],
      ) ?? [];

    if (objects.length > 0) {
      await s3.send(
        new DeleteObjectsCommand({
          Bucket: process.env.S3_BUCKET_NAME,
          Delete: { Objects: objects, Quiet: true },
        }),
      );
    }
  }

  await prisma.$transaction([
    prisma.profile.updateMany({
      where: { avatarId: image.id },
      data: { avatarId: null },
    }),
    prisma.image.delete({ where: { id: image.id } }),
  ]);

  if (image.experience) {
    revalidateExperienceCache(image.experience.id);
  }
  revalidateRepositoryCache("experiences", "categories");
  return { success: true, id: image.id };
}
