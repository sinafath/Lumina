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

  await prisma.location.deleteMany({
    where: { translations: { some: { name: { startsWith: prefix } } } },
  });
  await prisma.city.deleteMany({
    where: { translations: { some: { name: { startsWith: prefix } } } },
  });
  await prisma.region.deleteMany({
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

async function createCity(tag: string, name: string, languages: Language[] = [Language.en]) {
  return prisma.city.create({
    data: {
      translations: {
        create: languages.map((language) => ({
          language,
          name:
            language === Language.en
              ? `${tag}${name}`
              : `${tag}شهر`,
        })),
      },
    },
  });
}

async function createRegion(tag: string, suffix: string, languages: Language[] = [Language.en]) {
  return prisma.region.create({
    data: {
      slug: `${tag}${suffix}`,
      translations: {
        create: languages.map((language) => ({
          language,
          name:
            language === Language.en
              ? `${tag}Region ${suffix}`
              : `${tag}منطقه`,
        })),
      },
    },
  });
}

async function linkCityRegion(cityId: number, regionId: number) {
  return prisma.cityRegion.create({ data: { cityId, regionId } });
}

async function createLocationForCity(
  tag: string,
  cityId: number,
  languages: Language[] = [Language.en],
) {
  return prisma.location.create({
    data: {
      cityId,
      translations: {
        create: languages.map((language) => ({
          language,
          name: `${tag}Place`,
          country: "Testland",
          city: { connect: { id: cityId } },
        })),
      },
    },
  });
}

async function createExperienceForLocation(
  tag: string,
  ownerId: number,
  locationId: number,
  published = true,
  languages: Language[] = [Language.en],
  slugSuffix = "exp",
) {
  return prisma.experience.create({
    data: {
      slug: `${tag}${slugSuffix}`,
      owner: { connect: { id: ownerId } },
      published,
      location: { connect: { id: locationId } },
      translations: {
        create: languages.map((language) => ({
          language,
          title: `${tag}Exp`,
          description: "desc",
        })),
      },
    },
  });
}

async function createCityWithPublishedExperience(
  tag: string,
  cityName: string,
  options: { published?: boolean; languages?: Language[]; experienceSlug?: string } = {},
) {
  const { published = true, languages = [Language.en], experienceSlug = "exp" } = options;
  const owner = await createOwner(tag);
  const city = await createCity(tag, cityName, languages);
  const location = await createLocationForCity(tag, city.id, languages);
  await createExperienceForLocation(tag, owner.id, location.id, published, languages, experienceSlug);
  return { owner, city, location };
}

/* ---------------------------------------------------------------------------
 *  listDestinationsFilter
 * ------------------------------------------------------------------------- */
describe("repositories: listDestinationsFilter", () => {
  it("returns a paginated shape with minimal args", async () => {
    const result = await repositories.listDestinationsFilter({
      pagination: { page: 1, pageSize: 5 },
      language: Language.en,
    });

    expect(Array.isArray(result.cities)).toBe(true);
    expect(result.page).toBe(1);
    expect(result.pageSize).toBe(5);
    expect(typeof result.totalItems).toBe("number");
    expect(result.hasPreviousPage).toBe(false);
    expect(result.hasNextPage).toBe(1 < Math.ceil(result.totalItems / 5) || false);
  });

  it("includes only cities with a published experience in the language", async () => {
    const tag = nextTag();
    const publishedCity = (
      await createCityWithPublishedExperience(tag, "PublishedCity", { published: true })
    ).city;
    const unpublishedCity = (
      await createCityWithPublishedExperience(tag, "UnpublishedCity", { published: false })
    ).city;
    await createCity(tag, "NoExperienceCity");

    const result = await repositories.listDestinationsFilter({
      pagination: { page: 1, pageSize: 100 },
      language: Language.en,
      where: tag,
    });
    const ids = result.cities.map((city) => city.id);

    expect(ids).toContain(publishedCity.id);
    expect(ids).not.toContain(unpublishedCity.id);
  });

  it("excludes cities whose published experience lacks the requested translation", async () => {
    const tag = nextTag();
    const city = (
      await createCityWithPublishedExperience(tag, "PersianOnlyCity", {
        published: true,
        languages: [Language.fa],
      })
    ).city;

    const result = await repositories.listDestinationsFilter({
      pagination: { page: 1, pageSize: 100 },
      language: Language.en,
      where: tag,
    });
    const ids = result.cities.map((city) => city.id);

    expect(ids).not.toContain(city.id);
  });

  it("filters by city name case-insensitively", async () => {
    const tag = nextTag();
    const tehran = (await createCityWithPublishedExperience(tag, "Tehran City")).city;
    const shiraz = (await createCityWithPublishedExperience(tag, "Shiraz City")).city;

    const result = await repositories.listDestinationsFilter({
      pagination: { page: 1, pageSize: 100 },
      language: Language.en,
      where: "tehran",
    });
    const ids = result.cities.map((city) => city.id);

    expect(ids).toContain(tehran.id);
    expect(ids).not.toContain(shiraz.id);
  });

  it("filters by region slug", async () => {
    const tag = nextTag();
    const region = await createRegion(tag, "region1");
    const inRegion = (await createCityWithPublishedExperience(tag, "InRegionCity")).city;
    const outside = (await createCityWithPublishedExperience(tag, "OutsideCity")).city;
    await linkCityRegion(inRegion.id, region.id);

    const result = await repositories.listDestinationsFilter({
      pagination: { page: 1, pageSize: 100 },
      language: Language.en,
      region: region.slug,
    });
    const ids = result.cities.map((city) => city.id);

    expect(ids).toContain(inRegion.id);
    expect(ids).not.toContain(outside.id);
  });

  it("returns an empty page with hasNextPage false after the last page", async () => {
    const tag = nextTag();
    for (let i = 0; i < 3; i += 1) {
      await createCityWithPublishedExperience(tag, `PageCity${i}`);
    }

    const result = await repositories.listDestinationsFilter({
      pagination: { page: 1000, pageSize: 10 },
      language: Language.en,
      where: tag,
    });

    expect(result.cities).toEqual([]);
    expect(result.hasNextPage).toBe(false);
    expect(result.hasPreviousPage).toBe(true);
  });

  it("computes experienceCountByCity correctly", async () => {
    const tag = nextTag();
    const owner = await createOwner(tag);
    const city = await createCity(tag, "CountCity");
    const location = await createLocationForCity(tag, city.id);

    await createExperienceForLocation(tag, owner.id, location.id, true, [Language.en], "exp1");
    await createExperienceForLocation(tag, owner.id, location.id, true, [Language.en], "exp2");

    const result = await repositories.listDestinationsFilter({
      pagination: { page: 1, pageSize: 100 },
      language: Language.en,
      where: tag,
    });

    expect(result.experienceCountByCity.get(city.id)).toBe(2);
  });

  it("paginates with page and pageSize", async () => {
    const tag = nextTag();
    const created = [];

    for (let i = 0; i < 5; i += 1) {
      const { city } = await createCityWithPublishedExperience(tag, `PagCity${i}`);
      created.push(city);
    }

    const first = await repositories.listDestinationsFilter({
      pagination: { page: 1, pageSize: 2 },
      language: Language.en,
      where: tag,
    });
    const second = await repositories.listDestinationsFilter({
      pagination: { page: 2, pageSize: 2 },
      language: Language.en,
      where: tag,
    });

    const firstIds = first.cities.map((city) => city.id);
    const secondIds = second.cities.map((city) => city.id);

    expect(firstIds).toHaveLength(2);
    expect(secondIds).toHaveLength(2);
    expect(new Set([...firstIds, ...secondIds]).size).toBe(4);
  });
});

/* ---------------------------------------------------------------------------
 *  listDestinationRegions
 * ------------------------------------------------------------------------- */
describe("repositories: listDestinationRegions", () => {
  it("returns regions that have city memberships and a translation", async () => {
    const tag = nextTag();
    const region = await createRegion(tag, "region1");
    const city = await createCity(tag, "RegionCity");
    await linkCityRegion(city.id, region.id);

    const result = await repositories.listDestinationRegions(Language.en);
    const found = result.find((item) => item.slug === region.slug);

    expect(found).toBeDefined();
    expect(found?.translations[0]?.name).toBe(`${tag}Region region1`);
  });

  it("excludes regions without city memberships", async () => {
    const tag = nextTag();
    const region = await createRegion(tag, "emptyregion");

    const result = await repositories.listDestinationRegions(Language.en);
    const slugs = result.map((item) => item.slug);

    expect(slugs).not.toContain(region.slug);
  });

  it("excludes regions without a translation in the language", async () => {
    const tag = nextTag();
    const region = await createRegion(tag, "persianregion", [Language.fa]);
    const city = await createCity(tag, "PersianRegionCity");
    await linkCityRegion(city.id, region.id);

    const result = await repositories.listDestinationRegions(Language.en);
    const slugs = result.map((item) => item.slug);

    expect(slugs).not.toContain(region.slug);
  });

  it("orders regions by slug ascending", async () => {
    const tag = nextTag();
    const regionB = await createRegion(tag, "b-region");
    const regionA = await createRegion(tag, "a-region");
    const city = await createCity(tag, "OrderCity");
    await linkCityRegion(city.id, regionB.id);
    await linkCityRegion(city.id, regionA.id);

    const result = await repositories.listDestinationRegions(Language.en);
    const ourSlugs = result
      .filter((item) => item.slug.startsWith(tag))
      .map((item) => item.slug);

    expect(ourSlugs).toEqual([...ourSlugs].sort());
  });
});

/* ---------------------------------------------------------------------------
 *  listLocations
 * ------------------------------------------------------------------------- */
describe("repositories: listLocations", () => {
  it("returns all translations when no language is given", async () => {
    const tag = nextTag();
    const location = await prisma.location.create({
      data: {
        translations: {
          create: [
            { language: Language.en, name: `${tag}Place`, country: "Testland" },
            { language: Language.fa, name: `${tag}مکان`, country: "Testland" },
          ],
        },
      },
    });

    const result = await repositories.listLocations({
      where: { id: location.id },
    });

    expect(result).toHaveLength(1);
    expect(result[0].translations.map((translation) => translation.language)).toEqual(
      expect.arrayContaining([Language.en, Language.fa]),
    );
  });

  it("returns only the requested translation when a language is given", async () => {
    const tag = nextTag();
    const location = await prisma.location.create({
      data: {
        translations: {
          create: [
            { language: Language.en, name: `${tag}Place`, country: "Testland" },
            { language: Language.fa, name: `${tag}مکان`, country: "Testland" },
          ],
        },
      },
    });

    const result = await repositories.listLocations({
      language: Language.en,
      where: { id: location.id },
    });

    expect(result).toHaveLength(1);
    expect(result[0].translations).toHaveLength(1);
    expect(result[0].translations[0]?.language).toBe(Language.en);
  });

  it("applies a custom where filter together with the language filter", async () => {
    const tag = nextTag();
    const first = await prisma.location.create({
      data: {
        translations: {
          create: [{ language: Language.en, name: `${tag}First`, country: "Testland" }],
        },
      },
    });
    await prisma.location.create({
      data: {
        translations: {
          create: [{ language: Language.en, name: `${tag}Second`, country: "Testland" }],
        },
      },
    });

    const result = await repositories.listLocations({
      language: Language.en,
      where: { id: first.id },
    });

    expect(result).toHaveLength(1);
    expect(result[0].id).toBe(first.id);
  });

  it("respects take, skip, and orderBy", async () => {
    const tag = nextTag();
    const created = [];

    for (let i = 0; i < 5; i += 1) {
      created.push(
        await prisma.location.create({
          data: {
            translations: {
              create: [{ language: Language.en, name: `${tag}Loc${i}`, country: "Testland" }],
            },
          },
        }),
      );
    }

    const sortedIds = [...created.map((location) => location.id)].sort(
      (a, b) => a - b,
    );

    const result = await repositories.listLocations({
      language: Language.en,
      where: { id: { in: created.map((location) => location.id) } },
      orderBy: { id: "asc" },
      take: 2,
      skip: 2,
    });

    expect(result.map((location) => location.id)).toEqual(sortedIds.slice(2, 4));
  });

  it("returns an empty list when nothing matches", async () => {
    const result = await repositories.listLocations({
      language: Language.en,
      where: { id: 999999 },
    });

    expect(result).toEqual([]);
  });
});

/* ---------------------------------------------------------------------------
 *  getLocationById
 * ------------------------------------------------------------------------- */
describe("repositories: getLocationById", () => {
  it("returns the location with all translations when no language is given", async () => {
    const tag = nextTag();
    const location = await prisma.location.create({
      data: {
        translations: {
          create: [
            { language: Language.en, name: `${tag}Place`, country: "Testland" },
            { language: Language.fa, name: `${tag}مکان`, country: "Testland" },
          ],
        },
      },
    });

    const result = await repositories.getLocationById(location.id);

    expect(result).not.toBeNull();
    expect(result?.id).toBe(location.id);
    expect(
      result?.translations.map((translation) => translation.language),
    ).toEqual(expect.arrayContaining([Language.en, Language.fa]));
  });

  it("returns only the requested translation when a language is given", async () => {
    const tag = nextTag();
    const location = await prisma.location.create({
      data: {
        translations: {
          create: [
            { language: Language.en, name: `${tag}Place`, country: "Testland" },
            { language: Language.fa, name: `${tag}مکان`, country: "Testland" },
          ],
        },
      },
    });

    const result = await repositories.getLocationById(location.id, Language.en);

    expect(result).not.toBeNull();
    expect(result?.translations).toHaveLength(1);
    expect(result?.translations[0]?.language).toBe(Language.en);
  });

  it("returns null for a missing id", async () => {
    const result = await repositories.getLocationById(999999);

    expect(result).toBeNull();
  });

  it("returns null when the location has no translation in the requested language", async () => {
    const tag = nextTag();
    const location = await prisma.location.create({
      data: {
        translations: {
          create: [{ language: Language.fa, name: `${tag}مکان`, country: "Testland" }],
        },
      },
    });

    const englishResult = await repositories.getLocationById(location.id, Language.en);
    const persianResult = await repositories.getLocationById(location.id, Language.fa);

    expect(englishResult).toBeNull();
    expect(persianResult?.translations[0]?.language).toBe(Language.fa);
  });
});

/* ---------------------------------------------------------------------------
 *  getCities
 * ------------------------------------------------------------------------- */
describe("repositories: getCities", () => {
  it("returns cities whose name contains the query case-insensitively", async () => {
    const tag = nextTag();
    const tehran = await createCity(tag, "Tehran City");
    const shiraz = await createCity(tag, "Shiraz City");

    const result = await repositories.getCities("tehran", Language.en);
    const ids = result.map((city) => city.id);

    expect(ids).toContain(tehran.id);
    expect(ids).not.toContain(shiraz.id);
  });

  it("includes translations for the requested language and English", async () => {
    const tag = nextTag();
    const city = await createCity(tag, "Mixed City", [Language.en, Language.fa]);

    const result = await repositories.getCities("mixed", Language.fa);
    const found = result.find((item) => item.id === city.id);

    expect(found).toBeDefined();
    const languages = found?.translations.map((translation) => translation.language) ?? [];
    expect(languages).toEqual(expect.arrayContaining([Language.fa, Language.en]));
  });

  it("returns an empty list when no city matches", async () => {
    const result = await repositories.getCities(`${prefix}non-existent-city`, Language.en);

    expect(result).toEqual([]);
  });
});

/* ---------------------------------------------------------------------------
 *  createLocation
 * ------------------------------------------------------------------------- */
describe("repositories: createLocation", () => {
  it("creates a location and returns it with an id", async () => {
    const tag = nextTag();

    const created = await repositories.createLocation({
      lat: 1.5,
      lng: 2.5,
      translations: {
        create: [{ language: Language.en, name: `${tag}New Place`, country: "Testland" }],
      },
    });

    expect(created.id).toBeGreaterThan(0);
    expect(created.lat).toBe(1.5);
    expect(created.lng).toBe(2.5);

    const refreshed = await repositories.getLocationById(created.id, Language.en);
    expect(refreshed?.translations[0]?.name).toBe(`${tag}New Place`);
  });

  it("invalidates cities and experiences cache entries", async () => {
    const tag = nextTag();
    revalidateTagMock.mockClear();

    await repositories.createLocation({
      translations: {
        create: [{ language: Language.en, name: `${tag}Cache Place`, country: "Testland" }],
      },
    });

    expect(revalidateTagMock).toHaveBeenCalledWith("cities", "max");
    expect(revalidateTagMock).toHaveBeenCalledWith("experiences", "max");
  });
});

/* ---------------------------------------------------------------------------
 *  updateLocation
 * ------------------------------------------------------------------------- */
describe("repositories: updateLocation", () => {
  it("updates a location and persists the change", async () => {
    const tag = nextTag();
    const location = await prisma.location.create({
      data: {
        lat: 0,
        lng: 0,
        translations: {
          create: [{ language: Language.en, name: `${tag}Place`, country: "Testland" }],
        },
      },
    });

    const updated = await repositories.updateLocation(location.id, {
      lat: 9,
      lng: 9,
      translations: {
        updateMany: {
          where: { language: Language.en },
          data: { name: `${tag}Updated Place` },
        },
      },
    });

    expect(updated.lat).toBe(9);
    expect(updated.lng).toBe(9);

    const refreshed = await repositories.getLocationById(location.id, Language.en);
    expect(refreshed?.translations[0]?.name).toBe(`${tag}Updated Place`);
  });

  it("throws P2025 when updating a missing id", async () => {
    await expect(
      repositories.updateLocation(999999, { lat: 1 }),
    ).rejects.toMatchObject({ code: "P2025" });
  });

  it("invalidates cities and experiences cache entries", async () => {
    const tag = nextTag();
    const location = await prisma.location.create({
      data: {
        translations: {
          create: [{ language: Language.en, name: `${tag}Place`, country: "Testland" }],
        },
      },
    });
    revalidateTagMock.mockClear();

    await repositories.updateLocation(location.id, { lat: 5 });

    expect(revalidateTagMock).toHaveBeenCalledWith("cities", "max");
    expect(revalidateTagMock).toHaveBeenCalledWith("experiences", "max");
  });
});

/* ---------------------------------------------------------------------------
 *  deleteLocation
 * ------------------------------------------------------------------------- */
describe("repositories: deleteLocation", () => {
  it("deletes a location and its translations", async () => {
    const tag = nextTag();
    const location = await prisma.location.create({
      data: {
        translations: {
          create: [
            { language: Language.en, name: `${tag}Place`, country: "Testland" },
            { language: Language.fa, name: `${tag}مکان`, country: "Testland" },
          ],
        },
      },
    });

    const deleted = await repositories.deleteLocation(location.id);

    expect(deleted.id).toBe(location.id);
    expect(
      await prisma.location.findUnique({ where: { id: location.id } }),
    ).toBeNull();
    expect(
      await prisma.locationTranslation.count({ where: { locationId: location.id } }),
    ).toBe(0);
  });

  it("throws P2025 when deleting a missing id", async () => {
    await expect(repositories.deleteLocation(999999)).rejects.toMatchObject({
      code: "P2025",
    });
  });

  it("invalidates cities and experiences cache entries", async () => {
    const tag = nextTag();
    const location = await prisma.location.create({
      data: {
        translations: {
          create: [{ language: Language.en, name: `${tag}Place`, country: "Testland" }],
        },
      },
    });
    revalidateTagMock.mockClear();

    await repositories.deleteLocation(location.id);

    expect(revalidateTagMock).toHaveBeenCalledWith("cities", "max");
    expect(revalidateTagMock).toHaveBeenCalledWith("experiences", "max");
  });
});
