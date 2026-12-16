import "server-only";
import prisma from "../prisma/prisma";
import {
  REPOSITORY_CACHE_TAGS,
  revalidateRepositoryCache,
} from "../lib/cache/cache-tags";
import type { Prisma } from "@/database/generated/prisma/client";

export async function listReviews(args: Prisma.ReviewFindManyArgs = {}) {
  return prisma.review.findMany(args);
}

export async function getReviewById(id: number) {
  return prisma.review.findUnique({ where: { id } });
}

export async function createReview(data: Prisma.ReviewCreateArgs["data"]) {
  const review = await prisma.review.create({ data });
  revalidateRepositoryCache(REPOSITORY_CACHE_TAGS.experiences);
  return review;
}

export async function updateReview(id: number, data: Prisma.ReviewUpdateArgs["data"]) {
  const review = await prisma.review.update({ where: { id }, data });
  revalidateRepositoryCache(REPOSITORY_CACHE_TAGS.experiences);
  return review;
}

export async function deleteReview(id: number) {
  const review = await prisma.review.delete({ where: { id } });
  revalidateRepositoryCache(REPOSITORY_CACHE_TAGS.experiences);
  return review;
}
