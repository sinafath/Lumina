import prisma from "../prisma/prisma";
import type { Prisma } from "@/database/generated/prisma/client";

export async function listTags(args: Prisma.TagFindManyArgs = {}) {
  return prisma.tag.findMany(args);
}

export async function getTagById(id: number) {
  return prisma.tag.findUnique({ where: { id } });
}

export async function createTag(data: Prisma.TagCreateArgs["data"]) {
  return prisma.tag.create({ data });
}

export async function updateTag(id: number, data: Prisma.TagUpdateArgs["data"]) {
  return prisma.tag.update({ where: { id }, data });
}

export async function deleteTag(id: number) {
  return prisma.tag.delete({ where: { id } });
}
