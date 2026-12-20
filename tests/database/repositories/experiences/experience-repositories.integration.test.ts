import { afterAll, afterEach, describe, expect, it, vi } from "vitest";
import prisma from "@/database/prisma/prisma";
import * as repositories from "@/database/repositories";
import { Currency, Language, type Prisma } from "@/database/generated/prisma/client";

vi.mock("next/cache", () => ({
  cacheTag: vi.fn(),
  revalidateTag: vi.fn(),
}));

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

  await prisma.location.deleteMany({
    where: { translations: { some: { name: { startsWith: prefix } } } },
  });
  await prisma.category.deleteMany({
    where: { slug: { startsWith: prefix } },
  });
  await prisma.city.deleteMany({
    where: { translations: { some: { name: { startsWith: prefix } } } },
  });
  await prisma.user.deleteMany({
    where: { email: { startsWith: prefix } },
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
    },
  });
}

async function createCity(tag: string, name: string, includeFa = false) {
  return prisma.city.create({
    data: {
      translations: {
        create: includeFa
          ? [
              { language: Language.en, name: `${tag}${name}` },
              { language: Language.fa, name: `${tag}شهر تست` },
            ]
          : [{ language: Language.en, name: `${tag}${name}` }],
      },
    },
  });
}

async function createCategory(
  tag: string,
  name: string,
  slugSuffix = "cat",
) {
  return prisma.category.create({
    data: {
      slug: `${tag}${slugSuffix}`,
      translations: {
        create: [{ language: Language.en, name: `${tag}${name}` }],
      },
    },
  });
}

type ExperienceOptions = {
  tag: string;
  ownerId: number;
  slugSuffix?: string;
  published?: boolean;
  title?: string;
  languages?: Language[];
  categoryIds?: number[];
  cityId?: number;
  priceAmountCents?: number;
  currency?: Currency;
  availability?: { startDate: Date; endDate: Date; spotCount: number };
  imageUrl?: string;
};

async function createExperienceWithOwner(options: ExperienceOptions) {
  const {
    tag,
    ownerId,
    slugSuffix = "exp",
    published = true,
    title = "Test Experience",
    languages = [Language.en],
    categoryIds,
    cityId,
    priceAmountCents,
    currency = Currency.USD,
    availability,
    imageUrl,
  } = options;

  const data: Prisma.ExperienceCreateInput = {
    slug: `${tag}${slugSuffix}`,
    owner: { connect: { id: ownerId } },
    published,
    translations: {
      create: languages.map((language) => ({
        language,
        title:
          language === Language.en
            ? title
            : language === Language.fa
              ? "تجربه تست"
              : title,
        description:
          language === Language.en
            ? "A test desc"
            : language === Language.fa
              ? "تست"
              : "Description",
      })),
    },
  };

  if (categoryIds !== undefined) {
    data.categories = { connect: categoryIds.map((id) => ({ id })) };
  }

  if (cityId !== undefined) {
    data.location = {
      create: {
        lat: 0,
        lng: 0,
        city: { connect: { id: cityId } },
        translations: {
          create: [
            {
              language: Language.en,
              name: `${tag}Place`,
              country: "Testland",
              city: { connect: { id: cityId } },
            },
          ],
        },
      },
    };
  }

  if (priceAmountCents !== undefined) {
    data.prices = {
      create: [{ amountCents: priceAmountCents, currency }],
    };
  }

  if (availability !== undefined) {
    data.availability = { create: [availability] };
  }

  if (imageUrl !== undefined) {
    data.images = {
      create: [{ url: imageUrl, alt: `${title} image` }],
    };
  }

  return prisma.experience.create({
    data,
    include: { translations: true, prices: true, images: true },
  });
}

type TestAssetsOptions = {
  published?: boolean;
  withLocation?: boolean;
  withImage?: boolean;
  withPrice?: boolean;
  withAvailability?: boolean;
  availabilitySpotCount?: number;
  priceAmountCents?: number;
  currency?: Currency;
  languages?: Language[];
  title?: string;
};

async function createTestAssets(options: TestAssetsOptions = {}) {
  const {
    published = true,
    withLocation = true,
    withImage = true,
    withPrice = true,
    withAvailability = false,
    availabilitySpotCount = 10,
    priceAmountCents = 5_000,
    currency = Currency.USD,
    languages = [Language.en, Language.fa],
    title = "Test Experience",
  } = options;

  const tag = nextTag();
  const user = await createOwner(tag);
  const city = withLocation
    ? await createCity(tag, "Test City", true)
    : null;

  const experience = await createExperienceWithOwner({
    tag,
    ownerId: user.id,
    published,
    title,
    languages,
    cityId: city?.id,
    priceAmountCents: withPrice ? priceAmountCents : undefined,
    currency,
    availability: withAvailability
      ? {
          startDate: new Date("2025-01-01"),
          endDate: new Date("2025-12-31"),
          spotCount: availabilitySpotCount,
        }
      : undefined,
    imageUrl: withImage
      ? `https://example.test/${tag}image.jpg`
      : undefined,
  });

  return { user, city, experience, tag };
}

/* ---------------------------------------------------------------------------
 *  listExperiences
 * ------------------------------------------------------------------------- */
describe("repositories: listExperiences", () => {
  it("hides unpublished experiences by default", async () => {
    const tag = nextTag();
    const user = await createOwner(tag);
    const published = await createExperienceWithOwner({
      tag,
      ownerId: user.id,
      slugSuffix: "pub",
      published: true,
    });
    const unpublished = await createExperienceWithOwner({
      tag,
      ownerId: user.id,
      slugSuffix: "unpub",
      published: false,
    });

    const result = await repositories.listExperiences({
      language: Language.en,
      where: { slug: { startsWith: tag } },
      take: 100,
    });

    const ids = result.map((experience) => experience.id);
    expect(ids).toContain(published.id);
    expect(ids).not.toContain(unpublished.id);
  });

  it("includes unpublished experiences when includeUnpublished is true", async () => {
    const tag = nextTag();
    const user = await createOwner(tag);
    const published = await createExperienceWithOwner({
      tag,
      ownerId: user.id,
      slugSuffix: "pub",
      published: true,
    });
    const unpublished = await createExperienceWithOwner({
      tag,
      ownerId: user.id,
      slugSuffix: "unpub",
      published: false,
    });

    const result = await repositories.listExperiences({
      language: Language.en,
      where: { slug: { startsWith: tag } },
      includeUnpublished: true,
      take: 100,
    });

    const ids = result.map((experience) => experience.id);
    expect(ids).toContain(published.id);
    expect(ids).toContain(unpublished.id);
  });

  it("filters by language", async () => {
    const tag = nextTag();
    const user = await createOwner(tag);
    const english = await createExperienceWithOwner({
      tag,
      ownerId: user.id,
      slugSuffix: "en",
      languages: [Language.en, Language.fa],
    });
    const persianOnly = await createExperienceWithOwner({
      tag,
      ownerId: user.id,
      slugSuffix: "fa",
      languages: [Language.fa],
    });

    const result = await repositories.listExperiences({
      language: Language.en,
      where: { slug: { startsWith: tag } },
      take: 100,
    });

    const ids = result.map((experience) => experience.id);
    expect(ids).toContain(english.id);
    expect(ids).not.toContain(persianOnly.id);
  });

  it("requires availability with positive spots when requireAvailability is true", async () => {
    const tag = nextTag();
    const user = await createOwner(tag);
    const available = await createExperienceWithOwner({
      tag,
      ownerId: user.id,
      slugSuffix: "available",
      availability: {
        startDate: new Date("2025-01-01"),
        endDate: new Date("2025-12-31"),
        spotCount: 5,
      },
    });
    const noSpots = await createExperienceWithOwner({
      tag,
      ownerId: user.id,
      slugSuffix: "nospots",
      availability: {
        startDate: new Date("2025-01-01"),
        endDate: new Date("2025-12-31"),
        spotCount: 0,
      },
    });

    const result = await repositories.listExperiences({
      language: Language.en,
      where: { slug: { startsWith: tag } },
      requireAvailability: true,
      take: 100,
    });

    const ids = result.map((experience) => experience.id);
    expect(ids).toContain(available.id);
    expect(ids).not.toContain(noSpots.id);
  });

  it("respects take and skip pagination", async () => {
    const tag = nextTag();
    const user = await createOwner(tag);
    const createdIds: number[] = [];

    for (let i = 0; i < 5; i += 1) {
      const experience = await createExperienceWithOwner({
        tag,
        ownerId: user.id,
        slugSuffix: `page${i}`,
      });
      createdIds.push(experience.id);
    }

    const sortedIds = [...createdIds].sort((a, b) => a - b);
    const first = await repositories.listExperiences({
      language: Language.en,
      where: { slug: { startsWith: tag } },
      orderBy: { id: "asc" },
      take: 2,
      skip: 0,
    });
    const second = await repositories.listExperiences({
      language: Language.en,
      where: { slug: { startsWith: tag } },
      orderBy: { id: "asc" },
      take: 2,
      skip: 2,
    });

    expect(first.map((experience) => experience.id)).toEqual(
      sortedIds.slice(0, 2),
    );
    expect(second.map((experience) => experience.id)).toEqual(
      sortedIds.slice(2, 4),
    );
  });

  it("applies a custom where filter together with domain filters", async () => {
    const { experience } = await createTestAssets();

    const result = await repositories.listExperiences({
      language: Language.en,
      where: { slug: experience.slug },
      take: 1,
    });

    expect(result).toHaveLength(1);
    expect(result[0].slug).toBe(experience.slug);
  });

  it("returns an empty array when no experience matches", async () => {
    const result = await repositories.listExperiences({
      language: Language.en,
      where: { slug: `${prefix}non-existent-slug` },
      take: 10,
    });

    expect(result).toEqual([]);
  });
});

/* ---------------------------------------------------------------------------
 *  getExperienceById
 * ------------------------------------------------------------------------- */
describe("repositories: getExperienceById", () => {
  it("returns the experience with the requested translation", async () => {
    const { experience } = await createTestAssets();

    const result = await repositories.getExperienceById(
      experience.id,
      Language.en,
    );

    expect(result).not.toBeNull();
    expect(result?.id).toBe(experience.id);
    expect(result?.translations).toHaveLength(1);
    expect(result?.translations[0]?.language).toBe(Language.en);
    expect(result?.translations[0]?.title).toBe("Test Experience");
    expect(result?.translations[0]?.description).toBe("A test desc");
  });

  it("returns null for a missing id", async () => {
    const result = await repositories.getExperienceById(999999, Language.en);

    expect(result).toBeNull();
  });

  it("returns null when the experience has no translation for the language", async () => {
    const tag = nextTag();
    const user = await createOwner(tag);
    const experience = await createExperienceWithOwner({
      tag,
      ownerId: user.id,
      languages: [Language.fa],
    });

    const englishResult = await repositories.getExperienceById(
      experience.id,
      Language.en,
    );
    const persianResult = await repositories.getExperienceById(
      experience.id,
      Language.fa,
    );

    expect(englishResult).toBeNull();
    expect(persianResult?.translations[0]?.language).toBe(Language.fa);
  });
});

/* ---------------------------------------------------------------------------
 *  getExperienceCardDataById
 * ------------------------------------------------------------------------- */
describe("repositories: getExperienceCardDataById", () => {
  it("returns exact card data for an existing experience", async () => {
    const { experience, tag } = await createTestAssets();

    const result = await repositories.getExperienceCardDataById(
      experience.id,
      Language.en,
      Currency.USD,
    );

    expect(result).toEqual({
      slug: experience.slug,
      translation: { title: "Test Experience" },
      price: { amountCents: 5_000, currency: Currency.USD },
      image: {
        url: `https://example.test/${tag}image.jpg`,
        alt: "Test Experience image",
      },
      city: { name: `${tag}Test City` },
      review: null,
    });
  });

  it("returns null for a missing id", async () => {
    const result = await repositories.getExperienceCardDataById(
      999999,
      Language.en,
    );

    expect(result).toBeNull();
  });
});

/* ---------------------------------------------------------------------------
 *  getCityByExperienceId
 * ------------------------------------------------------------------------- */
describe("repositories: getCityByExperienceId", () => {
  it("returns the city translation when the experience has a city", async () => {
    const { experience, tag } = await createTestAssets();

    const city = await repositories.getCityByExperienceId(
      experience.id,
      Language.en,
    );

    expect(city).not.toBeNull();
    expect(city?.name).toBe(`${tag}Test City`);
  });

  it("returns null when the experience has no location", async () => {
    const tag = nextTag();
    const user = await createOwner(tag);
    const experience = await createExperienceWithOwner({
      tag,
      ownerId: user.id,
    });

    const city = await repositories.getCityByExperienceId(
      experience.id,
      Language.en,
    );

    expect(city).toBeNull();
  });
});

/* ---------------------------------------------------------------------------
 *  getReviewByExperienceId
 * ------------------------------------------------------------------------- */
describe("repositories: getReviewByExperienceId", () => {
  it("returns the most recent review ordered by createdAt desc and id desc", async () => {
    const { experience, user } = await createTestAssets();

    await prisma.review.create({
      data: {
        experienceId: experience.id,
        userId: user.id,
        language: Language.en,
        rating: 3,
        title: "Older",
        body: "Older review",
        createdAt: new Date("2025-01-01T00:00:00Z"),
      },
    });
    await prisma.review.create({
      data: {
        experienceId: experience.id,
        userId: user.id,
        language: Language.en,
        rating: 4,
        title: "Newest first",
        body: "First newest review",
        createdAt: new Date("2025-01-03T00:00:00Z"),
      },
    });
    const newestTie = await prisma.review.create({
      data: {
        experienceId: experience.id,
        userId: user.id,
        language: Language.en,
        rating: 5,
        title: "Newest tie",
        body: "Second newest review",
        createdAt: new Date("2025-01-03T00:00:00Z"),
      },
    });

    const result = await repositories.getReviewByExperienceId(
      experience.id,
      Language.en,
    );

    expect(result).not.toBeNull();
    expect(result?.id).toBe(newestTie.id);
    expect(result?.rating).toBe(5);
  });

  it("returns null when no reviews exist", async () => {
    const { experience } = await createTestAssets();

    const result = await repositories.getReviewByExperienceId(
      experience.id,
      Language.en,
    );

    expect(result).toBeNull();
  });
});

/* ---------------------------------------------------------------------------
 *  getLatestExperiences
 * ------------------------------------------------------------------------- */
describe("repositories: getLatestExperiences", () => {
  it("returns up to take published experiences with English translation, newest first", async () => {
    const tag = nextTag();
    const user = await createOwner(tag);
    const created = [];

    for (let i = 0; i < 7; i += 1) {
      created.push(
        await createExperienceWithOwner({
          tag,
          ownerId: user.id,
          slugSuffix: `latest${i}`,
          title: `Latest ${i}`,
        }),
      );
    }

    const result = await repositories.getLatestExperiences(Language.en, 4);

    expect(result).toHaveLength(4);
    expect(result.map((experience) => experience.slug)).toEqual([
      created[6].slug,
      created[5].slug,
      created[4].slug,
      created[3].slug,
    ]);
  });

  it("respects a custom take value", async () => {
    const tag = nextTag();
    const user = await createOwner(tag);
    const created = [];

    for (let i = 0; i < 3; i += 1) {
      created.push(
        await createExperienceWithOwner({
          tag,
          ownerId: user.id,
          slugSuffix: `take${i}`,
          title: `Take ${i}`,
        }),
      );
    }

    const result = await repositories.getLatestExperiences(Language.en, 2);

    expect(result).toHaveLength(2);
    expect(result.map((experience) => experience.slug)).toEqual([
      created[2].slug,
      created[1].slug,
    ]);
  });

  it("excludes unpublished experiences", async () => {
    const tag = nextTag();
    const user = await createOwner(tag);
    const published = await createExperienceWithOwner({
      tag,
      ownerId: user.id,
      slugSuffix: "pub",
      published: true,
    });
    const unpublished = await createExperienceWithOwner({
      tag,
      ownerId: user.id,
      slugSuffix: "unpub-latest",
      published: false,
    });

    const result = await repositories.getLatestExperiences(Language.en, 10);
    const ids = result.map((experience) => experience.id);

    expect(ids).toContain(published.id);
    expect(ids).not.toContain(unpublished.id);
  });
});

/* ---------------------------------------------------------------------------
 *  listExperienceSlugs
 * ------------------------------------------------------------------------- */
describe("repositories: listExperienceSlugs", () => {
  it("returns slugs of published experiences only", async () => {
    const tag = nextTag();
    const user = await createOwner(tag);
    const published = await createExperienceWithOwner({
      tag,
      ownerId: user.id,
      slugSuffix: "pub-slugs",
      published: true,
    });
    const unpublished = await createExperienceWithOwner({
      tag,
      ownerId: user.id,
      slugSuffix: "unpub-slugs",
      published: false,
    });

    const slugs = (await repositories.listExperienceSlugs()).map(
      (experience) => experience.slug,
    );

    expect(slugs).toContain(published.slug);
    expect(slugs).not.toContain(unpublished.slug);
  });
});

/* ---------------------------------------------------------------------------
 *  createExperience / updateExperience / deleteExperience
 * ------------------------------------------------------------------------- */
describe("repositories: createExperience, updateExperience, deleteExperience", () => {
  it("creates an experience and returns it with id > 0", async () => {
    const tag = nextTag();
    const user = await createOwner(tag);

    const newExperience = await repositories.createExperience({
      slug: `${tag}new-exp`,
      owner: { connect: { id: user.id } },
      published: false,
      translations: {
        create: [
          { language: Language.en, title: "Brand New", description: "" },
        ],
      },
    });

    expect(newExperience.id).toBeGreaterThan(0);
    expect(newExperience.slug).toBe(`${tag}new-exp`);
  });

  it("throws P2002 when a duplicate slug is used", async () => {
    const tag = nextTag();
    const user = await createOwner(tag);

    await repositories.createExperience({
      slug: `${tag}dup-slug`,
      owner: { connect: { id: user.id } },
      published: false,
    });

    await expect(
      repositories.createExperience({
        slug: `${tag}dup-slug`,
        owner: { connect: { id: user.id } },
        published: false,
      }),
    ).rejects.toMatchObject({ code: "P2002" });
  });

  it("updates an existing experience", async () => {
    const { experience } = await createTestAssets();

    const updated = await repositories.updateExperience(experience.id, {
      published: false,
      translations: {
        updateMany: {
          where: { language: Language.en },
          data: { title: "Updated Title" },
        },
      },
    });

    expect(updated.published).toBe(false);
    expect(updated.slug).toBe(experience.slug);

    const refreshed = await repositories.getExperienceById(
      experience.id,
      Language.en,
    );
    expect(refreshed?.translations[0]?.title).toBe("Updated Title");
  });

  it("throws P2025 when updating a missing id", async () => {
    await expect(
      repositories.updateExperience(999999, { published: false }),
    ).rejects.toMatchObject({ code: "P2025" });
  });

  it("deletes an experience and cascades translations, timeline, and prices", async () => {
    const { experience } = await createTestAssets({ withImage: false });
    const locationId = experience.locationId;

    if (locationId === null) {
      throw new Error("Test fixture is missing a location.");
    }

    await prisma.experienceTimeline.create({
      data: {
        experienceId: experience.id,
        locationId,
        position: 1,
        translations: {
          create: [
            { language: Language.en, time: "09:00", description: "Step" },
          ],
        },
      },
    });

    expect(experience.translations).toHaveLength(2);
    expect(experience.prices).toHaveLength(1);

    const deleted = await repositories.deleteExperience(experience.id);

    expect(deleted.id).toBe(experience.id);
    expect(
      await prisma.experience.findUnique({ where: { id: experience.id } }),
    ).toBeNull();
    expect(
      await prisma.experienceTranslation.count({
        where: { experienceId: experience.id },
      }),
    ).toBe(0);
    expect(
      await prisma.experienceTimeline.count({
        where: { experienceId: experience.id },
      }),
    ).toBe(0);
    expect(
      await prisma.price.count({ where: { experienceId: experience.id } }),
    ).toBe(0);
  });

  it("throws P2025 when deleting a missing id", async () => {
    await expect(repositories.deleteExperience(999999)).rejects.toMatchObject({
      code: "P2025",
    });
  });
});

/* ---------------------------------------------------------------------------
 *  getExperienceCardDataBySlug
 * ------------------------------------------------------------------------- */
describe("repositories: getExperienceCardDataBySlug", () => {
  it("returns exact card data for an existing slug and language", async () => {
    const { experience, tag } = await createTestAssets();

    const result = await repositories.getExperienceCardDataBySlug(
      experience.slug,
      Language.en,
      Currency.USD,
    );

    expect(result).toEqual({
      slug: experience.slug,
      translation: { title: "Test Experience" },
      price: { amountCents: 5_000, currency: Currency.USD },
      image: {
        url: `https://example.test/${tag}image.jpg`,
        alt: "Test Experience image",
      },
      city: { name: `${tag}Test City` },
      review: null,
    });
  });

  it("returns null for a missing slug", async () => {
    const result = await repositories.getExperienceCardDataBySlug(
      `${prefix}no-such-slug`,
      Language.en,
    );

    expect(result).toBeNull();
  });

  it("returns price null when the currency is not available", async () => {
    const { experience } = await createTestAssets();

    const result = await repositories.getExperienceCardDataBySlug(
      experience.slug,
      Language.en,
      Currency.TOMAN,
    );

    expect(result).not.toBeNull();
    expect(result?.price).toBeNull();
  });

  it("returns the review aggregate when reviews exist", async () => {
    const { experience, user } = await createTestAssets();

    await prisma.review.createMany({
      data: [
        {
          experienceId: experience.id,
          userId: user.id,
          language: Language.en,
          rating: 4,
          title: "Good",
          body: "Nice",
        },
        {
          experienceId: experience.id,
          userId: user.id,
          language: Language.en,
          rating: 5,
          title: "Great",
          body: "Excellent",
        },
      ],
    });

    const result = await repositories.getExperienceCardDataBySlug(
      experience.slug,
      Language.en,
      Currency.USD,
    );

    expect(result?.review).toEqual({ averageRating: 4.5, count: 2 });
  });
});

/* ---------------------------------------------------------------------------
 *  getExperiencePageDataBySlug
 * ------------------------------------------------------------------------- */
describe("repositories: getExperiencePageDataBySlug", () => {
  it("returns full page data for an existing slug and language", async () => {
    const { experience, tag } = await createTestAssets();

    const result = await repositories.getExperiencePageDataBySlug(
      experience.slug,
      Language.en,
    );

    expect(result).not.toBeNull();
    expect(result?.slug).toBe(experience.slug);
    expect(result?.translations).toEqual([
      { title: "Test Experience", description: "A test desc" },
    ]);
    expect(result?.images).toHaveLength(1);
    expect(result?.images[0]).toMatchObject({
      url: `https://example.test/${tag}image.jpg`,
      alt: "Test Experience image",
    });
    expect(result?.location).not.toBeNull();
    expect(result?.location?.translations).toHaveLength(1);
    expect(result?.location?.translations[0]?.name).toBe(`${tag}Place`);
    expect(
      result?.location?.translations[0]?.city?.translations[0]?.name,
    ).toBe(`${tag}Test City`);
    expect(result?.reviews).toEqual([]);
    expect(result?.features).toEqual([]);
    expect(result?.timeline).toEqual([]);
    expect(result?.prices).toEqual([
      { amountCents: 5_000, currency: Currency.USD },
    ]);
  });

  it("returns null for a missing slug", async () => {
    const result = await repositories.getExperiencePageDataBySlug(
      `${prefix}non-existent-slug`,
      Language.en,
    );

    expect(result).toBeNull();
  });

  it("returns reviews ordered by createdAt desc and id desc, limited to 2", async () => {
    const { experience, user } = await createTestAssets();
    const baseTime = new Date("2025-01-01T00:00:00Z");

    await prisma.review.create({
      data: {
        experienceId: experience.id,
        userId: user.id,
        language: Language.en,
        rating: 1,
        title: "Oldest",
        body: "a",
        createdAt: baseTime,
      },
    });
    await prisma.review.create({
      data: {
        experienceId: experience.id,
        userId: user.id,
        language: Language.en,
        rating: 3,
        title: "Middle",
        body: "b",
        createdAt: new Date(baseTime.getTime() + 60_000),
      },
    });
    const newestFirst = await prisma.review.create({
      data: {
        experienceId: experience.id,
        userId: user.id,
        language: Language.en,
        rating: 4,
        title: "Newest first",
        body: "c",
        createdAt: new Date(baseTime.getTime() + 120_000),
      },
    });
    const newestSecond = await prisma.review.create({
      data: {
        experienceId: experience.id,
        userId: user.id,
        language: Language.en,
        rating: 5,
        title: "Newest second",
        body: "d",
        createdAt: new Date(baseTime.getTime() + 120_000),
      },
    });

    const result = await repositories.getExperiencePageDataBySlug(
      experience.slug,
      Language.en,
    );
    const reviews = result?.reviews ?? [];

    expect(reviews).toHaveLength(2);
    expect(reviews.map((review) => review.id)).toEqual([
      newestSecond.id,
      newestFirst.id,
    ]);
    expect(reviews.map((review) => review.rating)).toEqual([5, 4]);
  });

  it("returns timeline items ordered by position asc", async () => {
    const { experience } = await createTestAssets();
    const locationId = experience.locationId;

    if (locationId === null) {
      throw new Error("Test fixture is missing a location.");
    }

    await prisma.experienceTimeline.create({
      data: {
        experienceId: experience.id,
        locationId,
        position: 2,
        translations: {
          create: [
            { language: Language.en, time: "10:00", description: "Second" },
          ],
        },
      },
    });
    await prisma.experienceTimeline.create({
      data: {
        experienceId: experience.id,
        locationId,
        position: 1,
        translations: {
          create: [
            { language: Language.en, time: "09:00", description: "First" },
          ],
        },
      },
    });

    const result = await repositories.getExperiencePageDataBySlug(
      experience.slug,
      Language.en,
    );
    const timeline = result?.timeline ?? [];

    expect(timeline).toHaveLength(2);
    expect(
      timeline.map((item) => item.translations[0]?.description),
    ).toEqual(["First", "Second"]);
  });
});

/* ---------------------------------------------------------------------------
 *  getSimilarExperiencesByCategory
 * ------------------------------------------------------------------------- */
describe("repositories: getSimilarExperiencesByCategory", () => {
  it("returns other published experiences in the same category, up to take", async () => {
    const tag = nextTag();
    const user = await createOwner(tag);
    const category = await createCategory(tag, "Adventure");

    const current = await createExperienceWithOwner({
      tag,
      ownerId: user.id,
      slugSuffix: "current",
      categoryIds: [category.id],
    });
    const similarA = await createExperienceWithOwner({
      tag,
      ownerId: user.id,
      slugSuffix: "sim-a",
      categoryIds: [category.id],
    });
    const similarB = await createExperienceWithOwner({
      tag,
      ownerId: user.id,
      slugSuffix: "sim-b",
      categoryIds: [category.id],
    });
    const unpublished = await createExperienceWithOwner({
      tag,
      ownerId: user.id,
      slugSuffix: "sim-unpub",
      published: false,
      categoryIds: [category.id],
    });
    const unrelated = await createExperienceWithOwner({
      tag,
      ownerId: user.id,
      slugSuffix: "sim-unrelated",
    });

    const result = await repositories.getSimilarExperiencesByCategory(
      current.slug,
      Language.en,
      2,
    );
    const ids = result.map((experience) => experience.id);

    expect(result).toHaveLength(2);
    expect(ids).toEqual(expect.arrayContaining([similarA.id, similarB.id]));
    expect(ids).not.toContain(current.id);
    expect(ids).not.toContain(unpublished.id);
    expect(ids).not.toContain(unrelated.id);
  });

  it("returns an empty array for a missing current slug", async () => {
    const result = await repositories.getSimilarExperiencesByCategory(
      `${prefix}missing-slug`,
      Language.en,
      5,
    );

    expect(result).toEqual([]);
  });

  it("falls back to other published experiences when current has no categories", async () => {
    const tag = nextTag();
    const user = await createOwner(tag);

    const current = await createExperienceWithOwner({
      tag,
      ownerId: user.id,
      slugSuffix: "current",
    });
    const otherA = await createExperienceWithOwner({
      tag,
      ownerId: user.id,
      slugSuffix: "other-a",
    });
    const otherB = await createExperienceWithOwner({
      tag,
      ownerId: user.id,
      slugSuffix: "other-b",
    });
    const unpublished = await createExperienceWithOwner({
      tag,
      ownerId: user.id,
      slugSuffix: "unpublished",
      published: false,
    });

    const result = await repositories.getSimilarExperiencesByCategory(
      current.slug,
      Language.en,
      100,
    );
    const ids = result.map((experience) => experience.id);

    expect(ids).toContain(otherA.id);
    expect(ids).toContain(otherB.id);
    expect(ids).not.toContain(current.id);
    expect(ids).not.toContain(unpublished.id);
    expect(result.length).toBeLessThanOrEqual(100);
  });
});

/* ---------------------------------------------------------------------------
 *  listExperiencesFilter
 * ------------------------------------------------------------------------- */
describe("repositories: listExperiencesFilter", () => {
  it("returns the expected shape with minimal args", async () => {
    const result = await repositories.listExperiencesFilter({
      pagination: { page: 1, pageSize: 5 },
      language: Language.en,
    });

    expect(Array.isArray(result.experiences)).toBe(true);
    expect(result.pagination.page).toBe(1);
    expect(result.pagination.pageSize).toBe(5);
    expect(typeof result.pagination.totalItems).toBe("number");
    expect(typeof result.pagination.totalPages).toBe("number");
    expect(result.pagination.hasPreviousPage).toBe(false);
    expect(result.pagination.hasNextPage).toBe(
      1 < result.pagination.totalPages,
    );
  });

  it("computes pagination fields correctly", async () => {
    const baseline = await repositories.listExperiencesFilter({
      pagination: { page: 1, pageSize: 5 },
      language: Language.en,
    });
    const baselineTotal = baseline.pagination.totalItems;

    const tag = nextTag();
    const user = await createOwner(tag);

    for (let i = 0; i < 12; i += 1) {
      await createExperienceWithOwner({
        tag,
        ownerId: user.id,
        slugSuffix: `filter${i}`,
        title: `Filter ${i}`,
      });
    }

    const result = await repositories.listExperiencesFilter({
      pagination: { page: 1, pageSize: 5 },
      language: Language.en,
    });
    const expectedTotal = baselineTotal + 12;

    expect(result.pagination.totalItems).toBe(expectedTotal);
    expect(result.pagination.totalPages).toBe(
      Math.ceil(expectedTotal / 5),
    );
    expect(result.pagination.hasNextPage).toBe(true);
    expect(result.pagination.hasPreviousPage).toBe(false);
  });

  it("applies startDate, endDate, and spotCount availability filters", async () => {
    const tag = nextTag();
    const user = await createOwner(tag);
    const matching = await createExperienceWithOwner({
      tag,
      ownerId: user.id,
      slugSuffix: "match",
      availability: {
        startDate: new Date("2025-06-01"),
        endDate: new Date("2025-08-01"),
        spotCount: 5,
      },
    });
    const outsideDates = await createExperienceWithOwner({
      tag,
      ownerId: user.id,
      slugSuffix: "outside",
      availability: {
        startDate: new Date("2024-01-01"),
        endDate: new Date("2024-02-01"),
        spotCount: 5,
      },
    });
    const noSpots = await createExperienceWithOwner({
      tag,
      ownerId: user.id,
      slugSuffix: "nospots",
      availability: {
        startDate: new Date("2025-06-01"),
        endDate: new Date("2025-08-01"),
        spotCount: 0,
      },
    });
    const noAvailability = await createExperienceWithOwner({
      tag,
      ownerId: user.id,
      slugSuffix: "noavailability",
    });

    const result = await repositories.listExperiencesFilter({
      pagination: { page: 1, pageSize: 100 },
      language: Language.en,
      startDate: new Date("2025-01-01"),
      endDate: new Date("2025-12-31"),
      spotCount: 1,
    });
    const ids = result.experiences.map((experience) => experience.id);

    expect(ids).toContain(matching.id);
    expect(ids).not.toContain(outsideDates.id);
    expect(ids).not.toContain(noSpots.id);
    expect(ids).not.toContain(noAvailability.id);
  });

  it("applies city filter as case-insensitive contains", async () => {
    const tag = nextTag();
    const user = await createOwner(tag);
    const tehran = await createCity(tag, "Tehran City");
    const shiraz = await createCity(tag, "Shiraz City");
    const tehranExperience = await createExperienceWithOwner({
      tag,
      ownerId: user.id,
      slugSuffix: "tehran",
      cityId: tehran.id,
    });
    const shirazExperience = await createExperienceWithOwner({
      tag,
      ownerId: user.id,
      slugSuffix: "shiraz",
      cityId: shiraz.id,
    });

    const result = await repositories.listExperiencesFilter({
      pagination: { page: 1, pageSize: 100 },
      language: Language.en,
      cities: ["tehran"],
    });
    const ids = result.experiences.map((experience) => experience.id);

    expect(ids).toContain(tehranExperience.id);
    expect(ids).not.toContain(shirazExperience.id);
  });

  it("applies category filter by slug or English name", async () => {
    const tag = nextTag();
    const user = await createOwner(tag);
    const category = await createCategory(tag, "Adventure", "cat1");
    const otherCategory = await createCategory(tag, "Culture", "cat2");
    const inCategory = await createExperienceWithOwner({
      tag,
      ownerId: user.id,
      slugSuffix: "in-category",
      categoryIds: [category.id],
    });
    const inOtherCategory = await createExperienceWithOwner({
      tag,
      ownerId: user.id,
      slugSuffix: "in-other-category",
      categoryIds: [otherCategory.id],
    });

    const bySlug = await repositories.listExperiencesFilter({
      pagination: { page: 1, pageSize: 100 },
      language: Language.en,
      category: category.slug,
    });
    const bySlugIds = bySlug.experiences.map((experience) => experience.id);

    expect(bySlugIds).toContain(inCategory.id);
    expect(bySlugIds).not.toContain(inOtherCategory.id);

    const byName = await repositories.listExperiencesFilter({
      pagination: { page: 1, pageSize: 100 },
      language: Language.en,
      category: `${tag}Adventure`,
    });
    const byNameIds = byName.experiences.map((experience) => experience.id);

    expect(byNameIds).toContain(inCategory.id);
    expect(byNameIds).not.toContain(inOtherCategory.id);
  });

  it("applies price range filters", async () => {
    const tag = nextTag();
    const user = await createOwner(tag);
    const price3k = await createExperienceWithOwner({
      tag,
      ownerId: user.id,
      slugSuffix: "price3k",
      priceAmountCents: 3_000,
    });
    const price7k = await createExperienceWithOwner({
      tag,
      ownerId: user.id,
      slugSuffix: "price7k",
      priceAmountCents: 7_000,
    });
    const price12k = await createExperienceWithOwner({
      tag,
      ownerId: user.id,
      slugSuffix: "price12k",
      priceAmountCents: 12_000,
    });
    const price20k = await createExperienceWithOwner({
      tag,
      ownerId: user.id,
      slugSuffix: "price20k",
      priceAmountCents: 20_000,
    });

    const idsFor = async (
      price: "0-50" | "50-100" | "100-150" | "more-than-150",
    ) => {
      const result = await repositories.listExperiencesFilter({
        pagination: { page: 1, pageSize: 100 },
        language: Language.en,
        price,
      });
      return result.experiences.map((experience) => experience.id);
    };

    const ids0To50 = await idsFor("0-50");
    expect(ids0To50).toContain(price3k.id);
    expect(ids0To50).not.toContain(price7k.id);

    const ids50To100 = await idsFor("50-100");
    expect(ids50To100).toContain(price7k.id);
    expect(ids50To100).not.toContain(price3k.id);
    expect(ids50To100).not.toContain(price12k.id);

    const ids100To150 = await idsFor("100-150");
    expect(ids100To150).toContain(price12k.id);
    expect(ids100To150).not.toContain(price7k.id);
    expect(ids100To150).not.toContain(price20k.id);

    const idsMoreThan150 = await idsFor("more-than-150");
    expect(idsMoreThan150).toContain(price20k.id);
    expect(idsMoreThan150).not.toContain(price12k.id);
  });

  it("returns an empty page with hasNextPage false after the last page", async () => {
    const tag = nextTag();
    const user = await createOwner(tag);

    for (let i = 0; i < 3; i += 1) {
      await createExperienceWithOwner({
        tag,
        ownerId: user.id,
        slugSuffix: `page${i}`,
      });
    }

    const firstPage = await repositories.listExperiencesFilter({
      pagination: { page: 1, pageSize: 10 },
      language: Language.en,
    });
    const beyondPage = firstPage.pagination.totalPages + 1;
    const result = await repositories.listExperiencesFilter({
      pagination: { page: beyondPage, pageSize: 10 },
      language: Language.en,
    });

    expect(firstPage.pagination.totalItems).toBeGreaterThanOrEqual(3);
    expect(result.experiences).toEqual([]);
    expect(result.pagination.hasNextPage).toBe(false);
    expect(result.pagination.hasPreviousPage).toBe(true);
  });

  it("orders experiences by createdAt desc and id desc", async () => {
    const tag = nextTag();
    const user = await createOwner(tag);
    const created = [];

    for (let i = 0; i < 3; i += 1) {
      created.push(
        await createExperienceWithOwner({
          tag,
          ownerId: user.id,
          slugSuffix: `order${i}`,
          title: `Order ${i}`,
        }),
      );
    }

    const result = await repositories.listExperiencesFilter({
      pagination: { page: 1, pageSize: 100 },
      language: Language.en,
    });
    const ids = result.experiences.map((experience) => experience.id);
    const positions = created.map((experience) => ids.indexOf(experience.id));

    expect(positions.every((position) => position >= 0)).toBe(true);
    expect(positions[2]).toBeLessThan(positions[1]);
    expect(positions[1]).toBeLessThan(positions[0]);
  });

  it("returns all experiences when no filters beyond language are set", async () => {
    const tag = nextTag();
    const user = await createOwner(tag);
    const created = [];

    for (let i = 0; i < 5; i += 1) {
      created.push(
        await createExperienceWithOwner({
          tag,
          ownerId: user.id,
          slugSuffix: `all${i}`,
          title: `All ${i}`,
        }),
      );
    }

    const result = await repositories.listExperiencesFilter({
      pagination: { page: 1, pageSize: 100 },
      language: Language.en,
    });
    const ids = result.experiences.map((experience) => experience.id);

    expect(result.pagination.totalItems).toBeGreaterThanOrEqual(5);
    for (const experience of created) {
      expect(ids).toContain(experience.id);
    }
  });

  it("hides unpublished experiences", async () => {
    const before = await repositories.listExperiencesFilter({
      pagination: { page: 1, pageSize: 10 },
      language: Language.en,
    });

    const tag = nextTag();
    const user = await createOwner(tag);
    const published = await createExperienceWithOwner({
      tag,
      ownerId: user.id,
      slugSuffix: "pub",
      published: true,
    });
    const unpublished = await createExperienceWithOwner({
      tag,
      ownerId: user.id,
      slugSuffix: "unpub",
      published: false,
    });

    const after = await repositories.listExperiencesFilter({
      pagination: { page: 1, pageSize: 100 },
      language: Language.en,
    });
    const ids = after.experiences.map((experience) => experience.id);

    expect(ids).toContain(published.id);
    expect(ids).not.toContain(unpublished.id);
    expect(after.pagination.totalItems).toBe(
      before.pagination.totalItems + 1,
    );
  });
});
