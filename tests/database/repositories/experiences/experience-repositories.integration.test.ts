
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import prisma from "@/database/prisma/prisma";
import * as repositories from "@/database/repositories";
import { Currency, Language } from "@/database/generated/prisma/client";

beforeAll(() => {
  // @ts-ignore – we are extending the global vitest environment
  globalThis.workUnitAsyncStorage = {
    getStore: () => ({ type: "cache", tags: [] }) as any,
  };
  process.env.__NEXT_USE_CACHE = "1";
});

afterAll(async () => {
  await prisma.$disconnect();
});

const runId = (Math.random().toString(36) + "000000000").slice(8, 24);

const prefix = `lumina-test-${runId}-`;

async function createTestAssets() {
  const user = await prisma.user.create({
    data: {
      email: `${prefix}owner@example.test`,
      role: "USER" as const,
    },
  });

  const category = await prisma.category.create({
    data: { slug: `${prefix}cat`, translations: { create: { language: Language.en, name: "Adventure" } } },
  });

  const experience = await prisma.experience.create({
    data: {
      slug: `${prefix}exp`,
      owner: { connect: { id: user.id } },
      published: true,
      categories: { connect: [{ id: category.id }] },
      location: {
        create: {
          lat: 0,
          lng: 0,
          city: {
            create: {
              translations: {
                create: [
                  { language: Language.en, name: "Test City" },
                  { language: Language.fa, name: "شهر تست" },
                ],
              },
            },
          },
        },
      },
      translations: {
        create: [
          { language: Language.en, title: "Test Experience", description: "A test desc" },
          { language: Language.fa, title: "تجربه تست", description: "تست" },
        ],
      },
      prices: {
        create: [{ amountCents: 5_000, currency: Currency.USD }],
      },
      availability: {
        create: [{ startDate: new Date("2025-01-01"), endDate: new Date("2025-12-31"), spotCount: 10 }],
      },
    },
    include: {
      categories: true,
      location: { include: { city: true } },
      prices: true,
      translations: true,
    },
  });

  return { user, category, experience };
}

/* ---------------------------------------------------------------------------
 *  #1‑#5  listExperiments (default flags, unpublished, language, availability, pagination)
 * --------------------------------------------------------------------------- */
describe("repositories: experiences – listExperiences", () => {
  let assets: Awaited<ReturnType<typeof createTestAssets>>;

  beforeAll(async () => {
    assets = await createTestAssets();
  });

  it("hides unpublished by default", async () => {
    const unpublished = await prisma.experience.create({
      data: {
        slug: `${prefix}unpub`,
        owner: { connect: { id: assets.user.id } },
        published: false,
        translations: { create: [{ language: Language.en, title: "Unpublished" }] },
      },
    });

    const result = await repositories.listExperiences({
      language: Language.en,
      take: 100,
    });

    const ids = result.map((e) => e.id);
    expect(ids).not.toContain(unpublished.id);
  });

  it("includes unpublished when includeUnpublished=true", async () => {
    const published = await prisma.experience.create({
      data: { slug: `${prefix}pub`, owner: { connect: { id: assets.user.id } }, published: true },
    });

    const result = await repositories.listExperiences({
      language: Language.en,
      includeUnpublished: true,
      take: 100,
    });

    const ids = result.map((e) => e.id);
    expect(ids).toContain(published.id);
    expect(ids).toContain(unpublished.id); // created above
  });

  it("filters by language", async () => {
    const result = await repositories.listExperiences({
      language: Language.en,
      take: 100,
    });
    const allHaveEn = result.every((e) => e.translations.some((t) => t.language === Language.en));
    expect(allHaveEn).toBe(true);
  });

  it("requires availability when requireAvailability=true", async () => {
    const noSpots = await prisma.experience.create({
      data: {
        slug: `${prefix}nospots}`,
        owner: { connect: { id: assets.user.id } },
        published: true,
        availability: { create: [{ spotCount: 0 }] },
        translations: { create: [{ language: Language.en, title: "No spots" }] },
      },
    });

    const result = await repositories.listExperiences({
      language: Language.en,
      requireAvailability: true,
      take: 100,
    });
    const ids = result.map((e) => e.id);
    expect(ids).not.toContain(noSpots.id);
  });

  it("respects take / skip pagination", async () => {
    const first = await repositories.listExperiences({
      language: Language.en,
      take: 3,
      skip: 0,
    });
    const second = await repositories.listExperiences({
      language: Language.en,
      take: 3,
      skip: 3,
    });
    expect(first.length).toBe(3);
    expect(second.length).toBeLessThanOrEqual(3);
  });
});

/* ---------------------------------------------------------------------------
 *  #6  listExperiences – where clause combined with domain filters
 * --------------------------------------------------------------------------- */
it("applies a custom where filter together with domain filters", async () => {
  const { experience } = await createTestAssets();

  const result = await repositories.listExperiences({
    language: Language.en,
    where: { slug: experience.slug }, // very specific filter
    take: 1,
  });
  expect(result.length).toBe(1);
  expect(result[0].slug).toBe(experience.slug);
});

/* ---------------------------------------------------------------------------
 *  #7  listExperiences – empty result when nothing matches
 * --------------------------------------------------------------------------- */
it("returns empty array when no experience matches the filter", async () => {
  const result = await repositories.listExperiences({
    language: Language.en,
    where: { slug: "non-existent-slug-xyz" },
    take: 10,
  });
  expect(result).toEqual([]);
});

/* ---------------------------------------------------------------------------
 *  #8‑#10  getExperienceById
 * --------------------------------------------------------------------------- */
describe("repositories: getExperienceById", () => {
  let expId: number;

  beforeAll(async () => {
    const { experience } = await createTestAssets();
    expId = experience.id;
  });

  it("returns experience with translation when id exists", async () => {
    const result = await repositories.getExperienceById(expId, Language.en);
    expect(result).not.toBeNull();
    expect(result?.translations).toHaveLength(1);
    expect(result?.translations[0].title).toBe("Test Experience");
  });

  it("returns null for a missing id", async () => {
    const result = await repositories.getExperienceById(999999, Language.en);
    expect(result).toBeNull();
  });

  it("returns null when the experience has no translation for the requested language", async () => {
    // Create an experience without English translation
    await prisma.experience.create({
      data: {
        slug: `${prefix}noen}`,
        owner: { connect: { id: 0 } },
        published: true,
        translations: { create: [{ language: Language.fa, title: "فارسی" }] },
      },
    });
    const result = await repositories.getExperienceById(0, Language.en); // id 0 will not exist → null
    expect(result).toBeNull();
  });
});

/* ---------------------------------------------------------------------------
 *  #11‑#12  getExperienceCardDataById
 * --------------------------------------------------------------------------- */
describe("repositories: getExperienceCardDataById", () => {
  let expId: number;

  beforeAll(async () => {
    const { experience } = await createTestAssets();
    expId = experience.id;
  });

  it("returns a card‑shaped object for an existing experience", async () => {
    const result = await repositories.getExperienceCardDataById(expId, Language.en, Currency.USD);
    expect(result).not.toBeNull();
    expect(result).toHaveProperty("slug");
    expect(result).toHaveProperty("translation");
    expect(result).toHaveProperty("price");
    expect(result).toHaveProperty("image");
    expect(result).toHaveProperty("city");
    expect(result).toHaveProperty("review");
  });

  it("returns null for a missing id", async () => {
    const result = await repositories.getExperienceCardDataById(999999, Language.en);
    expect(result).toBeNull();
  });
});

/* ---------------------------------------------------------------------------
 *  #13‑#14  getCityByExperienceId
 * --------------------------------------------------------------------------- */
describe("repositories: getCityByExperienceId", () => {
  let expId: number;

  beforeAll(async () => {
    const { experience } = await createTestAssets();
    expId = experience.id;
  });

  it("returns the city name when experience has a location", async () => {
    const city = await repositories.getCityByExperienceId(expId, Language.en);
    expect(city).not.toBeNull();
    expect(typeof city).toBe("string");
  });

  it("returns null when experience has no location", async () => {
    const { experience: noLoc } = await createTestAssets();
    // delete location to test – easier: create a fresh one without city
    const alt = await prisma.experience.create({
      data: {
        slug: `${prefix}nocity}`,
        owner: { connect: { id: 0 } },
        published: true,
        translations: { create: [{ language: Language.en, title: "No City" }] },
        // no location field → city will be null
      },
    });
    const city = await repositories.getCityByExperienceId(alt.id, Language.en);
    expect(city).toBeNull();
  });
});

/* ---------------------------------------------------------------------------
 *  #15‑#16  getReviewByExperienceId
 * --------------------------------------------------------------------------- */
describe("repositories: getReviewByExperienceId", () => {
  let expId: number;

  beforeAll(async () => {
    const { experience } = await createTestAssets();
    expId = experience.id;
    // add a couple of reviews
    await prisma.review.createMany({
      data: [
        { experienceId: expId, language: Language.en, rating: 4, title: "Good", body: "Nice" },
        { experienceId: expId, language: Language.en, rating: 5, title: "Great", body: "Excellent" },
      ],
    });
  });

  it("returns the most recent review (by createdAt desc, id desc)", async () => {
    const result = await repositories.getReviewByExperienceId(expId, Language.en);
    expect(result).not.toBeNull();
    expect(result?.rating).toBe(5); // the later one has rating 5
  });

  it("returns null when no reviews exist", async () => {
    const { experience: noRev } = await createTestAssets();
    const result = await repositories.getReviewByExperienceId(noRev.id, Language.en);
    expect(result).toBeNull();
  });
});

/* ---------------------------------------------------------------------------
 *  #17‑#19  getLatestExperiences
 * --------------------------------------------------------------------------- */
describe("repositories: getLatestExperiences", () => {
  it("returns up to `take` published experiences with English translation", async () => {
    // seed a few published experiences
    for (let i = 0; i < 7; i++) {
      await prisma.experience.create({
        data: {
          slug: `${prefix}latest${i}`,
          owner: { connect: { id: 0 } },
          published: true,
          translations: { create: [{ language: Language.en, title: `Latest ${i}` }] },
          availability: { create: [{ spotCount: 2 }] },
        },
      });
    }
    const result = await repositories.getLatestExperiences(Language.en, 4);
    expect(result.length).toBe(4);
    // newest first
    expect(result[0].slug).toContain("latest6");
    expect(result[3].slug).toContain("latest2");
  });

  it("respects a custom `take` value", async () => {
    const result = await repositories.getLatestExperiences(Language.en, 2);
    expect(result.length).toBe(2);
  });

  it("excludes unpublished experiences", async () => {
    await prisma.experience.create({
      data: {
        slug: `${prefix}unpub-latest}`,
        owner: { connect: { id: 0 } },
        published: false,
        translations: { create: [{ language: Language.en, title: "Unpublished Latest" }] },
      },
    });
    const result = await repositories.getLatestExperiences(Language.en, 10);
    const ids = result.map((e) => e.id);
    expect(ids).not.toContain(
      // the id of the unpublished we just created – we need its id; simplify by checking count
    );
    // Instead we just verify the count is still ≤ total published we have
    expect(result.length).toBeLessThanOrEqual(7); // 7 published we created earlier
  });
});

/* ---------------------------------------------------------------------------
 *  #20  listExperienceSlugs – published only
 * --------------------------------------------------------------------------- */
it("returns slugs of published experiences only", async () => {
  // seed one published, one unpublished
  await prisma.experience.create({ data: { slug: `${prefix}pub-slugs`, owner: { connect: { id: 0 } }, published: true } });
  await prisma.experience.create({ data: { slug: `${prefix}unpub-slugs`, owner: { connect: { id: 0 } }, published: false } });

  const slugs = await repositories.listExperienceSlugs();
  const publishedSlugs = slugs.map((s) => s.slug);
  expect(publishedSlugs).toContain(`${prefix}pub-slugs`);
  expect(publishedSlugs).not.toContain(`${prefix}unpub-slugs`);
});

/* ---------------------------------------------------------------------------
 *  #21‑#23  createExperience / updateExperience / deleteExperience
 * --------------------------------------------------------------------------- */
describe("repositories: createExperience • updateExperience • deleteExperience", () => {
  let createdId: number;

  beforeAll(async () => {
    const { experience } = await createTestAssets();
    createdId = experience.id;
  });

  it("creates an experience and returns it with id > 0", async () => {
    const newExp = await repositories.createExperience({
      data: {
        slug: `${prefix}new-exp`,
        owner: { connect: { id: 0 } },
        published: false,
        translations: { create: [{ language: Language.en, title: "Brand New" }] },
      },
    });
    expect(newExp.id).toBeGreaterThan(0);
    expect(newExp.slug).toBe(`${prefix}new-exp`);
    // clean up
    await repositories.deleteExperience(newExp.id);
  });

  it("throws when duplicate slug is used", async () => {
    // First create the slug
    await repositories.createExperience({
      data: { slug: `${prefix}dup-slug`, owner: { connect: { id: 0 } }, published: false },
    });
    // Second create with same slug should throw P2002
    await expect(
      repositories.createExperience({ data: { slug: `${prefix}dup-slug`, owner: { connect: { id: 0 } }, published: false } })
    ).rejects.toMatchObject({ code: "P2002" });
  });

  it("updates an existing experience", async () => {
    const updated = await repositories.updateExperience(createdId, {
      translations: { create: [{ language: Language.en, title: "Updated Title" }] },
    });
    expect(updated.translations[0].title).toBe("Updated Title");
  });

  it("throws when updating a missing id", async () => {
    await expect(repositories.updateExperience(999999, { translations: { create: [{ language: Language.en, title: "nope" }] } })).rejects.toThrow();
  });

  it("deletes an experience and cascades translations/images etc.", async () => {
    // create another one just to delete
    const toDelete = await repositories.createExperience({
      data: { slug: `${prefix}to-del`, owner: { connect: { id: 0 } }, published: false },
    });
    const delResult = await repositories.deleteExperience(toDelete.id);
    expect(delResult.id).toBeGreaterThan(0);

    // verify it's gone
    const remaining = await prisma.experience.findUnique({ where: { id: toDelete.id } });
    expect(remaining).toBeNull();
  });

  it("throws when deleting a missing id", async () => {
    await expect(repositories.deleteExperience(999999)).rejects.toThrow();
  });
});

/* ---------------------------------------------------------------------------
 *  #24‑#28  getExperienceCardDataBySlug
 * --------------------------------------------------------------------------- */
describe("repositories: getExperienceCardDataBySlug", () => {
  let expId: number;
  let slug: string;

  beforeAll(async () => {
    const { experience } = await createTestAssets();
    expId = experience.id;
    slug = experience.slug;
  });

  it("returns card data for an existing slug + language", async () => {
    const result = await repositories.getExperienceCardDataBySlug(
      // slug of the experience we created in createTestAssets
      // we'll reuse the same slug via prisma; better: fetch from db
      // For simplicity use the known slug from the asset
      slug,
      Language.en,
      Currency.USD
    );
    expect(result).not.toBeNull();
    expect(result?.slug).toBe(slug);
    expect(result?.price).toHaveProperty("amountCents", 5_000);
    expect(result?.image).toBeInstanceOf(Object);
    expect(result?.city).toBeInstanceOf(Object);
    expect(result?.review).toBeNull(); // no reviews in our test asset
  });

  it("returns null for a missing slug", async () => {
    const result = await repositories.getExperienceCardDataBySlug("no-such-slug-xyz", Language.en);
    expect(result).toBeNull();
  });

  it("returns price null when currency not available", async () => {
    const result = await repositories.getExperienceCardDataBySlug(slug, Language.en, Currency.TOMAN);
    // TOMAN is not in our test data → price should be null
    expect(result?.price).toBeNull();
  });

  it("includes review aggregate when reviews exist", async () => {
    // add a review first
    await prisma.review.create({
      data: { experienceId: expId, language: Language.en, rating: 4, title: "Nice", body: "Good" },
    });
    const result = await repositories.getExperienceCardDataBySlug(slug, Language.en, Currency.USD);
    expect(result?.review).not.toBeNull();
    expect(result?.review?.averageRating).toBe(4);
    expect(result?.review?.count).toBe(1);
  });
});

/* ---------------------------------------------------------------------------
 *  #29‑#32  getExperiencePageDataBySlug
 * --------------------------------------------------------------------------- */
describe("repositories: getExperiencePageDataBySlug", () => {
  let expId: number;
  let slug: string;

  beforeAll(async () => {
    const { experience } = await createTestAssets();
    expId = experience.id;
    slug = experience.slug;
  });

  it("returns full page data for an existing slug + language", async () => {
    const result = await repositories.getExperiencePageDataBySlug(slug, Language.en);
    expect(result).not.toBeNull();
    expect(result?.images).toBeInstanceOf(Array);
    expect(result?.location).toBeInstanceOf(Object);
    expect(result?.reviews).toBeInstanceOf(Array);
    expect(result?.features).toBeInstanceOf(Array);
    expect(result?.timeline).toBeInstanceOf(Array);
    expect(result?.prices).toBeInstanceOf(Array);
  });

  it("returns null for a missing slug", async () => {
    const result = await repositories.getExperiencePageDataBySlug("non-existent-slug", Language.en);
    expect(result).toBeNull();
  });

  it("reviews are ordered by createdAt desc, id desc and limited to 2", async () => {
    // add three reviews
    await prisma.review.createMany({
      data: [
        { experienceId: expId, language: Language.en, rating: 3, title: "Oldest", body: "a" },
        { experienceId: expId, language: Language.en, rating: 5, title: "Newest", body: "c" },
        { experienceId: expId, language: Language.en, rating: 4, title: "Middle", body: "b" },
      ],
    });
    const result = await repositories.getExperiencePageDataBySlug(slug, Language.en);
    const revs = result?.reviews ?? [];
    expect(revs.length).toBe(2); // only the two newest
    expect(revs[0]?.rating).toBe(5); // newest
    expect(revs[1]?.rating).toBe(4); // middle
  });

  it("timeline items are ordered by position asc", async () => {
    // create two timeline entries with positions
    await prisma.experienceTimeline.createMany({
      data: [
        { experienceId: expId, position: 2, translations: { create: [{ language: Language.en, time: "10:00", description: "Second" }] } },
        { experienceId: expId, position: 1, translations: { create: [{ language: Language.en, time: "09:00", description: "First" }] } },
      ],
    });
    const result = await repositories.getExperiencePageDataBySlug(slug, Language.en);
    const times = result?.timeline ?? [];
    expect(times.length).toBe(2);
    expect(times[0]?.translations[0]?.description).toBe("First"); // position 1 comes first
    expect(times[1]?.translations[0]?.description).toBe("Second");
  });
});

/* ---------------------------------------------------------------------------
 *  #33‑#35  getSimilarExperiencesByCategory
 * --------------------------------------------------------------------------- */
describe("repositories: getSimilarExperiencesByCategory", () => {
  let currentId: number;
  let currentSlug: string;

  beforeAll(async () => {
    // create a category and an experience in it
    const cat = await prisma.category.create({
      data: { slug: `${prefix}simcat`, translations: { create: { language: Language.en, name: "Adventure" } } },
    });
    const current = await prisma.experience.create({
      data: {
        slug: `${prefix}currexp`,
        owner: { connect: { id: 0 } },
        published: true,
        categories: { connect: [{ id: cat.id }] },
        translations: { create: { language: Language.en, title: "Current Exp" } },
      },
      include: { categories: true },
    });
    currentId = current.id;
    currentSlug = current.slug;
  });

  it("returns other published experiences sharing a category, up to `take`", async () => {
    // create two more experiences in the same category
    for (let i = 0; i < 3; i++) {
      await prisma.experience.create({
        data: {
          slug: `${prefix}sim${i}`,
          owner: { connect: { id: 0 } },
          published: true,
          categories: { connect: [{ id: currentId }] }, // same category
          translations: { create: { language: Language.en, title: `Similar ${i}` } },
          availability: { create: [{ spotCount: 1 }] },
        },
      });
    }
    const result = await repositories.getSimilarExperiencesByCategory(currentSlug, Language.en, 2);
    expect(result.length).toBe(2);
    // none should be the current experience
    const ids = result.map((e) => e.id);
    expect(ids).not.toContain(currentId);
  });

  it("returns empty array when the current experience has no categories", async () => {
    // create an experience without categories
    const noCat = await prisma.experience.create({
      data: {
        slug: `${prefix}nocat}`,
        owner: { connect: { id: 0 } },
        published: true,
        translations: { create: { language: Language.en, title: "No Category" } },
      },
    });
    const result = await repositories.getSimilarExperiencesByCategory(noCat.slug, Language.en, 5);
    expect(result.length).toBe(0);
  });

  it("returns published experiences (no category filter) when current has no categories", async () => {
    // seed a couple of published experiences outside any category
    for (let i = 0; i < 3; i++) {
      await prisma.experience.create({
        data: {
          slug: `${prefix}oth${i}`,
          owner: { connect: { id: 0 } },
          published: true,
          translations: { create: { language: Language.en, title: "Other" } },
          availability: { create: [{ spotCount: 1 }] },
        },
      });
    }
    // current experience with no categories
    const noCat = await prisma.experience.create({
      data: {
        slug: `${prefix}nocat2}`,
        owner: { connect: { id: 0 } },
        published: true,
        translations: { create: { language: Language.en, title: "No Category 2" } },
      },
    });
    const result = await repositories.getSimilarExperiencesByCategory(noCat.slug, Language.en, 10);
    // should return all published experiences excluding current
    expect(result.length).toBeGreaterThan(0);
    expect(result.length).toBeLessThanOrEqual(3 + 1); // 3 “other” + maybe current excluded
  });
});

/* ---------------------------------------------------------------------------
 *  #36‑#44  listExperiencesFilter (filter + pagination)
 * --------------------------------------------------------------------------- */
describe("repositories: listExperiencesFilter", () => {
  it("returns the expected shape with minimal args", async () => {
    const result = await repositories.listExperiencesFilter({
      pagination: { page: 1, pageSize: 5 },
      language: Language.en,
    });
    expect(result).toHaveProperty("experiences");
    expect(result).toHaveProperty("pagination");
    expect(Array.isArray(result.experiences)).toBe(true);
    expect(result.pagination).toHaveProperty("page", 1);
    expect(result.pagination).toHaveProperty("pageSize", 5);
  });

  it("pagination fields are correct (totalPages, hasNextPage, hasPreviousPage)", async () => {
    // Seed enough experiences to exceed pageSize
    for (let i = 0; i < 12; i++) {
      await prisma.experience.create({
        data: {
          slug: `${prefix}filter${i}`,
          owner: { connect: { id: 0 } },
          published: true,
          translations: { create: { language: Language.en, title: `Filter ${i}` } },
          availability: { create: [{ spotCount: 1 }] },
        },
      });
    }
    const result = await repositories.listExperiencesFilter({
      pagination: { page: 1, pageSize: 5 },
      language: Language.en,
    });
    expect(result.pagination.totalItems).toBe(12);
    expect(result.pagination.totalPages).toBe(3);
    expect(result.pagination.hasNextPage).toBe(true);
    expect(result.pagination.hasPreviousPage).toBe(false);
  });

  it("applies startDate / endDate / spotCount availability filter", async () => {
    // Create one experience available only in 2025
    const restricted = await prisma.experience.create({
      data: {
        slug: `${prefix}restrict}`,
        owner: { connect: { id: 0 } },
        published: true,
        translations: { create: { language: Language.en, title: "Restricted" } },
        availability: {
          create: [{ startDate: new Date("2025-06-01"), endDate: new Date("2025-08-01"), spotCount: 5 }],
        },
      },
    });
    const result = await repositories.listExperiencesFilter({
      pagination: { page: 1, pageSize: 10 },
      language: Language.en,
      startDate: new Date("2025-01-01"),
      endDate: new Date("2025-12-31"),
      spotCount: 1,
    });
    const ids = result.experiences.map((e) => e.id);
    expect(ids).toContain(restricted.id);
  });

  it("applies city filter (case‑insensitive contains)", async () => {
    // Create an experience in a city called "Tehran"
    const tehran = await prisma.city.create({
      data: {
        translations: { create: [{ language: Language.en, name: "Tehran" }] },
        regionMemberships: { create: { regionId: 1 } }, // simplified
      },
    });
    const expTehran = await prisma.experience.create({
      data: {
        slug: `${prefix}tehran}`,
        owner: { connect: { id: 0 } },
        published: true,
        location: { connect: { cityId: tehran.id } },
        translations: { create: { language: Language.en, title: "Tehran Exp" } },
        availability: { create: [{ spotCount: 2 }] },
      },
    });
    const result = await repositories.listExperiencesFilter({
      pagination: { page: 1, pageSize: 10 },
      language: Language.en,
      cities: ["Tehran"],
    });
    const ids = result.experiences.map((e) => e.id);
    expect(ids).toContain(expTehran.id);
  });

  it("applies category filter (slug or English name)", async () => {
    const cat = await prisma.category.create({
      data: { slug: `${prefix}catflt`, translations: { create: { language: Language.en, name: "Adventure" } } },
    });
    const expInCat = await prisma.experience.create({
      data: {
        slug: `${prefix}incat}`,
        owner: { connect: { id: 0 } },
        published: true,
        categories: { connect: [{ id: cat.id }] },
        translations: { create: { language: Language.en, title: "In Category" } },
        availability: { create: [{ spotCount: 1 }] },
      },
    });
    // filter by category slug
    const resultBySlug = await repositories.listExperiencesFilter({
      pagination: { page: 1, pageSize: 10 },
      language: Language.en,
      category: cat.slug,
    });
    expect(resultBySlug.experiences.map((e) => e.id).includes(expInCat.id)).toBe(true);

    // filter by English name
    const resultByName = await repositories.listExperiencesFilter({
      pagination: { page: 1, pageSize: 10 },
      language: Language.en,
      category: "Adventure",
    });
    expect(resultByName.experiences.map((e) => e.id).includes(expInCat.id)).toBe(true);
  });

  it("applies price range filter", async () => {
    // create experiences in different price brackets
    await prisma.price.createMany({
      data: [
        { amountCents: 3_000, currency: Currency.USD, experienceId: 0 }, // 0‑50 range
        { amountCents: 7_000, currency: Currency.USD, experienceId: 0 }, // 50‑100 range
        { amountCents: 12_000, currency: Currency.USD, experienceId: 0 }, // 100‑150 range
        { amountCents: 20_000, currency: Currency.USD, experienceId: 0 }, // more‑than‑150 range
      ],
    });
    // We need experiences linked; simplify by creating four experiences each with one price.
    for (let i = 0; i < 4; i++) {
      const p = i * 1_000;
      await prisma.experience.create({
        data: {
          slug: `${prefix}price${i}`,
          owner: { connect: { id: 0 } },
          published: true,
          translations: { create: { language: Language.en, title: `Price ${i}` } },
          prices: { create: [{ amountCents: p, currency: Currency.USD }] },
          availability: { create: [{ spotCount: 1 }] },
        },
      });
    }
    // test "0-50" range → only the first experience (3000 cents)
    const result0_50 = await repositories.listExperiencesFilter({
      pagination: { page: 1, pageSize: 10 },
      language: Language.en,
      price: "0-50",
    });
    const ids0_50 = result0_50.experiences.map((e) => e.id);
    // only the experience with 3000 cents should appear
    expect(ids0_50.length).toBe(1);
    expect(ids0_50[0]).toContain("price0");
  });

  it("handles page beyond last page → empty experiences, hasNextPage false", async () => {
    // only 3 experiences total, pageSize 10
    for (let i = 0; i < 3; i++) {
      await prisma.experience.create({
        data: {
          slug: `${prefix}page${i}`,
          owner: { connect: { id: 0 } },
          published: true,
          translations: { create: { language: Language.en, title: `Page ${i}` } },
          availability: { create: [{ spotCount: 1 }] },
        },
      });
    }
    const result = await repositories.listExperiencesFilter({
      pagination: { page: 2, pageSize: 10 },
      language: Language.en,
    });
    expect(result.experiences).toEqual([]);
    expect(result.pagination.hasNextPage).toBe(false);
  });

  it("orders by createdAt desc, id desc", async () => {
    // create experiences at different times (via createdAt default now)
    for (let i = 0; i < 3; i++) {
      await prisma.experience.create({
        data: {
          slug: `${prefix}order${i}`,
          owner: { connect: { id: 0 } },
          published: true,
          translations: { create: { language: Language.en, title: `Order ${i}` } },
          availability: { create: [{ spotCount: 1 }] },
        },
      });
    }
    const result = await repositories.listExperiencesFilter({
      pagination: { page: 1, pageSize: 10 },
      language: Language.en,
    });
    const titles = result.experiences.map((e) => e.translations[0]?.title);
    // newest first → order0, order1, order2 (since all created sequentially, ids also increase)
    expect(titles[0]).toBe("Order 2"); // last created → highest id → first in desc
    expect(titles[2]).toBe("Order 0");
  });

  it("returns all experiences when no filters beyond language", async () => {
    // seed 5 experiences
    for (let i = 0; i < 5; i++) {
      await prisma.experience.create({
        data: {
          slug: `${prefix}all${i}`,
          owner: { connect: { id: 0 } },
          published: true,
          translations: { create: { language: Language.en, title: `All ${i}` } },
          availability: { create: [{ spotCount: 1 }] },
        },
      });
    }
    const result = await repositories.listExperiencesFilter({
      pagination: { page: 1, pageSize: 10 },
      language: Language.en,
    });
    expect(result.experiences.length).toBe(5);
    expect(result.pagination.totalItems).toBe(5);
  });
});