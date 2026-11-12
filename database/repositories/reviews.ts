import prisma from "../prisma/prisma";
import type { Prisma } from "@/database/generated/prisma/client";

export async function listReviews(args: Prisma.ReviewFindManyArgs = {}) {
  return prisma.review.findMany(args);
}

export async function getReviewById(id: number) {
  return prisma.review.findUnique({ where: { id } });
}

export async function createReview(data: Prisma.ReviewCreateArgs["data"]) {
  return prisma.review.create({ data });
}

export async function updateReview(id: number, data: Prisma.ReviewUpdateArgs["data"]) {
  return prisma.review.update({ where: { id }, data });
}

export async function deleteReview(id: number) {
  return prisma.review.delete({ where: { id } });
}
