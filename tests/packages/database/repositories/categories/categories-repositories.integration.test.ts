import { afterAll, afterEach, describe, expect, it, vi } from "vitest";
import prisma from "@/database/prisma/prisma";
import * as repositories from "@/database/repositories";
import { Language } from "@/database/generated/prisma/client";
import { revalidateTag } from "next/cache";

vi.mock("next/cache", () => ({
  cacheTag: vi.fn(),
  revalidateTag: vi.fn(),
}));

const revalidateTagMock = revalidateTag as unknown as ReturnType<typeof vi.fn>;

const runId = (Math.random().toString(36) + "000000000").slice(8, 24);
const prefix = `lumina-test-${runId}-`;
let fixtureCounter = 0;

function nextTag() {
  fixtureCounter += 1;
  return `${prefix}${fixtureCounter}-`;
}

async function cleanupTestData() {
  const experiences = await prisma.experience.findMany({
    where: { slug: { startsWith: prefix } },
    select: { id: true },
  });
  const experienceIds = experiences.map((experience) => experience.id);

  if (experienceIds.length > 0) {
    await prisma.review.deleteMany({
      where: { experienceId: { in: experienceIds } },
    });
    await prisma.image.deleteMany({
      where: { experienceId: { in: experienceIds } },
    });
    await prisma.availability.deleteMany({
      where: { experienceId: { in: experienceIds } },
    });
    await prisma.experience.deleteMany({
      where: { id: { in: experienceIds } },
    });
  }

  await prisma.image.deleteMany({
    where: { url: { contains: prefix } },
  });
  await prisma.category.deleteMany({
    where: { slug: { startsWith: prefix } },
  });
  await prisma.user.deleteMany({
    where: { email: { startsWith: prefix } },
  });
  await prisma.profile.deleteMany({
    where: { user: { is: null } },
  });
}

afterEach(async () => {
  await cleanupTestData();
});

afterAll(async () => {
  await cleanupTestData();
  await prisma.$disconnect();
});

async function createOwner(tag: string) {
  return prisma.user.create({
    data: {
      email: `${tag}owner@example.test`,
      role: "USER",
      profile: { create: {} },
    },
  });
}

async function createCategory(
  tag: string,
  name: string,
  slugSuffix = "cat",
  languages: Language[] = [Language.en],
  imageUrl?: string,
) {
  return prisma.category.create({
    data: {
      slug: `${tag}${slugSuffix}`,
      translations: {
        create: languages.map((language) => ({
          language,
          name:
            language === Language.en
              ? `${tag}${name}`
              : language === Language.fa
                ? `${tag}دسته`
                : `${tag}${name}`,
        })),
      },
      ...(imageUrl
        ? { images: { create: [{ url: imageUrl, alt: `${tag}${name} image` }] } }
        : {}),
    },
    include: { translations: true, images: true },
  });
}

async function createExperience(
  tag: string,
  ownerId: number,
  categoryIds: number[],
  published = true,
  slugSuffix = "exp",
) {
  return prisma.experience.create({
    data: {
      slug: `${tag}${slugSuffix}`,
      owner: { connect: { id: ownerId } },
      published,
      categories: { connect: categoryIds.map((id) => ({ id })) },
      translations: {
        create: [
          { language: Language.en, title: `${tag}Exp`, description: "desc" },
        ],
      },
    },
  });
}

/* ---------------------------------------------------------------------------
 *  listCategories
 * ------------------------------------------------------------------------- */
describe("repositories: listCategories", () => {
  it("returns all translations when no language is given", async () => {
    const tag = nextTag();
    const category = await createCategory(tag, "Adventure", "cat", [
      Language.en,
      Language.fa,
    ]);

    const result = await repositories.listCategories({
      where: { slug: category.slug },
    });

    expect(result).toHaveLength(1);
    expect(result[0].id).toBe(category.id);
    expect(result[0].translations.map((translation) => translation.language)).toEqual(
      expect.arrayContaining([Language.en, Language.fa]),
    );
  });

  it("returns only the requested translation when a language is given", async () => {
    const tag = nextTag();
    const category = await createCategory(tag, "Adventure", "cat", [
      Language.en,
      Language.fa,
    ]);

    const result = await repositories.listCategories({
      language: Language.en,
      where: { slug: category.slug },
    });

    expect(result).toHaveLength(1);
    expect(result[0].translations).toHaveLength(1);
    expect(result[0].translations[0]?.language).toBe(Language.en);
  });

  it("hides categories without a translation in the requested language", async () => {
    const tag = nextTag();
    const englishCategory = await createCategory(tag, "Adventure", "en", [
      Language.en,
    ]);
    const persianCategory = await createCategory(tag, "Adventure", "fa", [
      Language.fa,
    ]);

    const result = await repositories.listCategories({
      language: Language.en,
      where: { slug: { startsWith: tag } },
    });

    const ids = result.map((category) => category.id);
    expect(ids).toContain(englishCategory.id);
    expect(ids).not.toContain(persianCategory.id);
  });

  it("applies a custom where filter together with the language filter", async () => {
    const tag = nextTag();
    const first = await createCategory(tag, "Adventure", "first", [Language.en]);
    await createCategory(tag, "Adventure", "second", [Language.en]);

    const result = await repositories.listCategories({
      language: Language.en,
      where: { slug: first.slug },
    });

    expect(result).toHaveLength(1);
    expect(result[0].slug).toBe(first.slug);
  });

  it("respects take, skip, and orderBy", async () => {
    const tag = nextTag();
    const created = [];

    for (let i = 0; i < 5; i += 1) {
      created.push(
        await createCategory(tag, "Adventure", `page${i}`, [Language.en]),
      );
    }

    const sortedIds = [...created.map((category) => category.id)].sort(
      (a, b) => a - b,
    );

    const result = await repositories.listCategories({
      language: Language.en,
      where: { slug: { startsWith: tag } },
      orderBy: { id: "asc" },
      take: 2,
      skip: 2,
    });

    expect(result.map((category) => category.id)).toEqual(
      sortedIds.slice(2, 4),
    );
  });

  it("returns an empty list when nothing matches", async () => {
    const result = await repositories.listCategories({
      language: Language.en,
      where: { slug: `${prefix}non-existent-slug` },
    });

    expect(result).toEqual([]);
  });
});

/* ---------------------------------------------------------------------------
 *  getFeaturedCategories
 * ------------------------------------------------------------------------- */
describe("repositories: getFeaturedCategories", () => {
  it("returns categories that have a published experience", async () => {
    const tag = nextTag();
    const category = await createCategory(tag, "Adventure", "cat", [Language.en]);
    const owner = await createOwner(tag);
    await createExperience(tag, owner.id, [category.id], true);

    const result = await repositories.getFeaturedCategories(Language.en, 100);

    expect(result.map((item) => item.id)).toContain(category.id);
  });

  it("excludes categories whose experiences are all unpublished", async () => {
    const tag = nextTag();
    const category = await createCategory(tag, "Adventure", "cat", [Language.en]);
    const owner = await createOwner(tag);
    await createExperience(tag, owner.id, [category.id], false);

    const result = await repositories.getFeaturedCategories(Language.en, 100);

    expect(result.map((item) => item.id)).not.toContain(category.id);
  });

  it("excludes categories with no experiences", async () => {
    const tag = nextTag();
    const category = await createCategory(tag, "Adventure", "cat", [Language.en]);

    const result = await repositories.getFeaturedCategories(Language.en, 100);

    expect(result.map((item) => item.id)).not.toContain(category.id);
  });

  it("excludes categories without the requested language", async () => {
    const tag = nextTag();
    const category = await createCategory(tag, "Adventure", "cat", [Language.fa]);
    const owner = await createOwner(tag);
    await createExperience(tag, owner.id, [category.id], true);

    const result = await repositories.getFeaturedCategories(Language.en, 100);

    expect(result.map((item) => item.id)).not.toContain(category.id);
  });

  it("returns the requested translation name and one image", async () => {
    const tag = nextTag();
    const imageUrl = `https://example.test/${tag}image.jpg`;
    const category = await createCategory(tag, "Adventure", "cat", [Language.en], imageUrl);
    const owner = await createOwner(tag);
    await createExperience(tag, owner.id, [category.id], true);

    const result = await repositories.getFeaturedCategories(Language.en, 100);
    const found = result.find((item) => item.id === category.id);

    expect(found).toBeDefined();
    expect(found?.translations).toEqual([{ name: `${tag}Adventure` }]);
    expect(found?.images).toEqual([{ url: imageUrl }]);
  });

  it("returns an empty image list when the category has no image", async () => {
    const tag = nextTag();
    const category = await createCategory(tag, "Adventure", "cat", [Language.en]);
    const owner = await createOwner(tag);
    await createExperience(tag, owner.id, [category.id], true);

    const result = await repositories.getFeaturedCategories(Language.en, 100);
    const found = result.find((item) => item.id === category.id);

    expect(found).toBeDefined();
    expect(found?.images).toEqual([]);
  });

  it("returns newest categories first", async () => {
    const tag = nextTag();
    const owner = await createOwner(tag);
    const created = [];

    for (let i = 0; i < 3; i += 1) {
      const category = await createCategory(tag, "Adventure", `new${i}`, [Language.en]);
      await createExperience(tag, owner.id, [category.id], true, `exp${i}`);
      created.push(category);
    }

    const result = await repositories.getFeaturedCategories(Language.en, 100);
    const ourIds = result
      .filter((item) => created.some((category) => category.id === item.id))
      .map((item) => item.id);

    expect(ourIds).toEqual([
      created[2].id,
      created[1].id,
      created[0].id,
    ]);
  });

  it("uses 4 as the default limit and respects a custom take", async () => {
    const tag = nextTag();
    const owner = await createOwner(tag);

    for (let i = 0; i < 5; i += 1) {
      const category = await createCategory(tag, "Adventure", `limit${i}`, [Language.en]);
      await createExperience(tag, owner.id, [category.id], true, `explimit${i}`);
    }

    const defaultResult = await repositories.getFeaturedCategories(Language.en);
    const customResult = await repositories.getFeaturedCategories(Language.en, 2);

    expect(defaultResult.length).toBeLessThanOrEqual(4);
    expect(customResult.length).toBeLessThanOrEqual(2);
  });
});

/* ---------------------------------------------------------------------------
 *  getCategoryById
 * ------------------------------------------------------------------------- */
describe("repositories: getCategoryById", () => {
  it("returns the category with all translations when no language is given", async () => {
    const tag = nextTag();
    const category = await createCategory(tag, "Adventure", "cat", [
      Language.en,
      Language.fa,
    ]);

    const result = await repositories.getCategoryById(category.id);

    expect(result).not.toBeNull();
    expect(result?.id).toBe(category.id);
    expect(
      result?.translations.map((translation) => translation.language),
    ).toEqual(expect.arrayContaining([Language.en, Language.fa]));
  });

  it("returns only the requested translation when a language is given", async () => {
    const tag = nextTag();
    const category = await createCategory(tag, "Adventure", "cat", [
      Language.en,
      Language.fa,
    ]);

    const result = await repositories.getCategoryById(category.id, Language.en);

    expect(result).not.toBeNull();
    expect(result?.translations).toHaveLength(1);
    expect(result?.translations[0]?.language).toBe(Language.en);
  });

  it("returns null for a missing id", async () => {
    const result = await repositories.getCategoryById(999999);

    expect(result).toBeNull();
  });

  it("returns null when the category has no translation in the requested language", async () => {
    const tag = nextTag();
    const category = await createCategory(tag, "Adventure", "cat", [Language.fa]);

    const englishResult = await repositories.getCategoryById(
      category.id,
      Language.en,
    );
    const persianResult = await repositories.getCategoryById(
      category.id,
      Language.fa,
    );

    expect(englishResult).toBeNull();
    expect(persianResult?.translations[0]?.language).toBe(Language.fa);
  });
});

/* ---------------------------------------------------------------------------
 *  createCategory
 * ------------------------------------------------------------------------- */
describe("repositories: createCategory", () => {
  it("creates a category with translations and returns it with an id", async () => {
    const tag = nextTag();

    const created = await repositories.createCategory({
      slug: `${tag}new-cat`,
      translations: {
        create: [{ language: Language.en, name: `${tag}New Category` }],
      },
    });

    expect(created.id).toBeGreaterThan(0);
    expect(created.slug).toBe(`${tag}new-cat`);

    const refreshed = await repositories.getCategoryById(created.id, Language.en);
    expect(refreshed?.translations[0]?.name).toBe(`${tag}New Category`);
  });

  it("throws P2002 when a duplicate slug is used", async () => {
    const tag = nextTag();

    await repositories.createCategory({
      slug: `${tag}dup-slug`,
      translations: {
        create: [{ language: Language.en, name: `${tag}Dup` }],
      },
    });

    await expect(
      repositories.createCategory({
        slug: `${tag}dup-slug`,
        translations: {
          create: [{ language: Language.en, name: `${tag}Dup 2` }],
        },
      }),
    ).rejects.toMatchObject({ code: "P2002" });
  });

  it("invalidates category and experience cache entries", async () => {
    const tag = nextTag();
    revalidateTagMock.mockClear();

    await repositories.createCategory({
      slug: `${tag}cache-cat`,
      translations: {
        create: [{ language: Language.en, name: `${tag}Cache` }],
      },
    });

    expect(revalidateTagMock).toHaveBeenCalledWith("categories", "max");
    expect(revalidateTagMock).toHaveBeenCalledWith("experiences", "max");
  });
});

/* ---------------------------------------------------------------------------
 *  updateCategory
 * ------------------------------------------------------------------------- */
describe("repositories: updateCategory", () => {
  it("updates an existing category", async () => {
    const tag = nextTag();
    const category = await createCategory(tag, "Adventure", "cat", [Language.en]);

    const updated = await repositories.updateCategory(category.id, {
      slug: `${tag}updated-cat`,
      translations: {
        updateMany: {
          where: { language: Language.en },
          data: { name: `${tag}Updated Name` },
        },
      },
    });

    expect(updated.slug).toBe(`${tag}updated-cat`);

    const refreshed = await repositories.getCategoryById(
      category.id,
      Language.en,
    );
    expect(refreshed?.translations[0]?.name).toBe(`${tag}Updated Name`);
  });

  it("throws P2025 when updating a missing id", async () => {
    await expect(
      repositories.updateCategory(999999, { slug: `${prefix}missing` }),
    ).rejects.toMatchObject({ code: "P2025" });
  });

  it("invalidates category and experience cache entries", async () => {
    const tag = nextTag();
    const category = await createCategory(tag, "Adventure", "cat", [Language.en]);
    revalidateTagMock.mockClear();

    await repositories.updateCategory(category.id, { slug: `${tag}updated` });

    expect(revalidateTagMock).toHaveBeenCalledWith("categories", "max");
    expect(revalidateTagMock).toHaveBeenCalledWith("experiences", "max");
  });
});

/* ---------------------------------------------------------------------------
 *  deleteCategory
 * ------------------------------------------------------------------------- */
describe("repositories: deleteCategory", () => {
  it("deletes a category and its translations", async () => {
    const tag = nextTag();
    const category = await createCategory(tag, "Adventure", "cat", [
      Language.en,
      Language.fa,
    ]);

    const deleted = await repositories.deleteCategory(category.id);

    expect(deleted.id).toBe(category.id);
    expect(
      await prisma.category.findUnique({ where: { id: category.id } }),
    ).toBeNull();
    expect(
      await prisma.categoryTranslation.count({
        where: { categoryId: category.id },
      }),
    ).toBe(0);
  });

  it("keeps experiences that belonged to the category", async () => {
    const tag = nextTag();
    const category = await createCategory(tag, "Adventure", "cat", [Language.en]);
    const owner = await createOwner(tag);
    const experience = await createExperience(tag, owner.id, [category.id], true);

    await repositories.deleteCategory(category.id);

    const refreshed = await prisma.experience.findUnique({
      where: { id: experience.id },
      include: { categories: true },
    });

    expect(refreshed).not.toBeNull();
    expect(refreshed?.categories).toHaveLength(0);
  });

  it("keeps category images but removes their link to the category", async () => {
    const tag = nextTag();
    const category = await createCategory(tag, "Adventure", "cat", [Language.en], `https://example.test/${tag}image.jpg`);
    const imageId = category.images[0]?.id;

    if (imageId === undefined) {
      throw new Error("Test fixture is missing an image.");
    }

    await repositories.deleteCategory(category.id);

    const image = await prisma.image.findUnique({ where: { id: imageId } });
    expect(image).not.toBeNull();
    expect(image?.categoryId).toBeNull();
  });

  it("throws P2025 when deleting a missing id", async () => {
    await expect(repositories.deleteCategory(999999)).rejects.toMatchObject({
      code: "P2025",
    });
  });

  it("invalidates category and experience cache entries", async () => {
    const tag = nextTag();
    const category = await createCategory(tag, "Adventure", "cat", [Language.en]);
    revalidateTagMock.mockClear();

    await repositories.deleteCategory(category.id);

    expect(revalidateTagMock).toHaveBeenCalledWith("categories", "max");
    expect(revalidateTagMock).toHaveBeenCalledWith("experiences", "max");
  });
});
