import "server-only";
import prisma from "../prisma/prisma";
import type { Prisma } from "@/database/generated/prisma/client";

export async function listBookmarks({
  take,
  skip,
  where,
  orderBy,
}: Pick<Prisma.BookmarkFindManyArgs, "take" | "skip" | "where" | "orderBy">) {
  return prisma.bookmark.findMany({
    take,
    skip,
    where,
    orderBy,
  });
}

export async function getBookmark(userId: number, experienceId: number) {
  return prisma.bookmark.findUnique({
    where: { userId_experienceId: { userId, experienceId } },
  });
}

export async function createBookmark(data: Prisma.BookmarkCreateArgs["data"]) {
  return prisma.bookmark.create({ data });
}

export async function deleteBookmark(userId: number, experienceId: number) {
  return prisma.bookmark.delete({
    where: { userId_experienceId: { userId, experienceId } },
  });
}
