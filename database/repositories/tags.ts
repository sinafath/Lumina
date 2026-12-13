import "server-only";
import prisma from "../prisma/prisma";
import type { Language, Prisma } from "@/database/generated/prisma/client";

type ListTagsArgs = Omit<Prisma.TagFindManyArgs, "where"> & {
  language?: Language;
  where?: Prisma.TagWhereInput;
};

export async function listTags({ language, where, ...args }: ListTagsArgs = {}) {
  return prisma.tag.findMany({
    ...args,
    where: language
      ? { AND: [where ?? {}, { translations: { some: { language } } }] }
      : where,
    include: {
      translations: language ? { where: { language } } : true,
    },
  });
}

export async function getTagById(id: number, language?: Language) {
  return prisma.tag.findUnique({
    where: {
      id,
      ...(language ? { translations: { some: { language } } } : {}),
    },
    include: {
      translations: language ? { where: { language } } : true,
    },
  });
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
