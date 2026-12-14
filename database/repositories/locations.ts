import "server-only";
import prisma from "../prisma/prisma";
import { cacheTag } from "next/cache";
import { Language, type Prisma } from "@/database/generated/prisma/client";
import { z } from "zod";
import {
  REPOSITORY_CACHE_TAGS,
  revalidateRepositoryCache,
} from "../lib/cache-tags";

const MAX_DESTINATION_PAGE_SIZE = 100;
const destinationFilterSchema = z.object({
  pagination: z.object({
    page: z.number().int().positive().max(Number.MAX_SAFE_INTEGER).default(1),
    pageSize: z
      .number()
      .int()
      .positive()
      .max(MAX_DESTINATION_PAGE_SIZE)
      .default(10),
  }).default({ page: 1, pageSize: 10 }),
  language: z.enum(Language),
  where: z.string().trim().min(1).optional(),
  region: z.string().trim().min(1).optional(),
});

type DestinationFilterArgs = z.input<typeof destinationFilterSchema>;

type ListLocationsArgs = Omit<Prisma.LocationFindManyArgs, "where"> & {
  language?: Language;
  where?: Prisma.LocationWhereInput;
};

function buildDestinationWhere(
  language: Language,
  cityName?: string,
  regionSlug?: string,
): Prisma.CityWhereInput {
  const filters: Prisma.CityWhereInput[] = [
    {
      translations: {
        some: {
          language,
          ...(cityName && {
            name: { contains: cityName, mode: "insensitive" },
          }),
        },
      },
    },
    {
      locationRecords: {
        some: {
          experiences: {
            some: {
              published: true,
              translations: { some: { language } },
            },
          },
        },
      },
    },
  ];

  if (regionSlug) {
    filters.push({
      regionMemberships: {
        some: { region: { is: { slug: regionSlug } } },
      },
    });
  }

  return { AND: filters };
}

export async function listDestinationsFilter(args: DestinationFilterArgs) {
  const {
    pagination: { page, pageSize },
    language,
    where: cityName,
    region,
  } = destinationFilterSchema.parse(args);
  const where = buildDestinationWhere(language, cityName, region);
  const skip = (page - 1) * pageSize;

  const [cities, totalItems] = await prisma.$transaction([
    prisma.city.findMany({
      where,
      skip,
      take: pageSize,
      orderBy: { id: "asc" },
      select: {
        id: true,
        translations: {
          where: { language },
          select: { name: true },
          take: 1,
        },
        regionMemberships: {
          select: {
            region: {
              select: {
                slug: true,
                translations: {
                  where: { language },
                  select: { name: true },
                  take: 1,
                },
              },
            },
          },
        },
        locationRecords: {
          where: {
            experiences: {
              some: {
                published: true,
                translations: { some: { language } },
              },
            },
          },
          select: {
            experiences: {
              where: {
                published: true,
                translations: { some: { language } },
              },
              orderBy: [{ createdAt: "desc" }, { id: "desc" }],
              take: 1,
              select: {
                images: {
                  select: { url: true, alt: true },
                  take: 1,
                },
              },
            },
          },
        },
      },
    }),
    prisma.city.count({ where }),
  ]);

  const cityIds = cities.map((city) => city.id);
  const experienceRows =
    cityIds.length === 0
      ? []
      : await prisma.experience.findMany({
          where: {
            published: true,
            translations: { some: { language } },
            location: { cityId: { in: cityIds } },
          },
          select: { location: { select: { cityId: true } } },
        });
  const experienceCountByCity = new Map<number, number>();
  for (const experience of experienceRows) {
    const cityId = experience.location?.cityId;
    if (cityId != null) {
      experienceCountByCity.set(
        cityId,
        (experienceCountByCity.get(cityId) ?? 0) + 1,
      );
    }
  }

  const totalPages = Math.ceil(totalItems / pageSize);

  return {
    destinations: cities.map((city) => ({
      id: city.id,
      name: city.translations[0]?.name ?? "",
      regions: city.regionMemberships.flatMap(({ region }) =>
        region.translations[0]
          ? [{ slug: region.slug, name: region.translations[0].name }]
          : [],
      ),
      experienceCount: experienceCountByCity.get(city.id) ?? 0,
      experiencesCount: experienceCountByCity.get(city.id) ?? 0,
      numberOfExperiences: experienceCountByCity.get(city.id) ?? 0,
      image:
        city.locationRecords
          .flatMap((location) => location.experiences)
          .flatMap((experience) => experience.images)[0] ?? { url: "", alt: null },
    })),
    pagination: {
      page,
      pageSize,
      totalItems,
      totalPages,
      hasNextPage: page < totalPages,
      hasPreviousPage: page > 1,
    },
  };
}

export async function listDestinationRegions(language: Language) {
  const regions = await prisma.region.findMany({
    where: {
      cityMemberships: { some: {} },
      translations: { some: { language } },
    },
    orderBy: { slug: "asc" },
    select: {
      slug: true,
      translations: {
        where: { language },
        select: { name: true },
        take: 1,
      },
    },
  });

  return regions.flatMap((region) =>
    region.translations[0]
      ? [{ slug: region.slug, name: region.translations[0].name }]
      : [],
  );
}

export async function listLocations({ language, where, ...args }: ListLocationsArgs = {}) {
  return prisma.location.findMany({
    ...args,
    where: language
      ? { AND: [where ?? {}, { translations: { some: { language } } }] }
      : where,
    include: {
      translations: language ? { where: { language } } : true,
    },
  });
}

export async function getLocationById(id: number, language?: Language) {
  return prisma.location.findUnique({
    where: {
      id,
      ...(language ? { translations: { some: { language } } } : {}),
    },
    include: {
      translations: language ? { where: { language } } : true,
    },
  });
}

export async function getCities(query: string, language: Language) {
  "use cache";
  cacheTag(REPOSITORY_CACHE_TAGS.cities);
  return prisma.city.findMany({
    where: {
      translations: {
        some: {
          language,
          name: { contains: query, mode: "insensitive" },
        },
      },
    },
    include: {
      translations: { where: { language: { in: [language, "en"] } } },
    },
  });
}

export async function createLocation(data: Prisma.LocationCreateArgs["data"]) {
  const location = await prisma.location.create({ data });
  revalidateRepositoryCache(
    REPOSITORY_CACHE_TAGS.cities,
    REPOSITORY_CACHE_TAGS.experiences,
  );
  return location;
}

export async function updateLocation(id: number, data: Prisma.LocationUpdateArgs["data"]) {
  const location = await prisma.location.update({ where: { id }, data });
  revalidateRepositoryCache(
    REPOSITORY_CACHE_TAGS.cities,
    REPOSITORY_CACHE_TAGS.experiences,
  );
  return location;
}

export async function deleteLocation(id: number) {
  const location = await prisma.location.delete({ where: { id } });
  revalidateRepositoryCache(
    REPOSITORY_CACHE_TAGS.cities,
    REPOSITORY_CACHE_TAGS.experiences,
  );
  return location;
}
