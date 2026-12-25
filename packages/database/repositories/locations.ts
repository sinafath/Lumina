import "server-only";
import { withObservability } from "../lib/observability/with-observability";
import prisma from "../prisma/prisma";
import { cacheTag } from "next/cache";
import { Language, type Prisma } from "@/database/generated/prisma/client";
import {
  REPOSITORY_CACHE_TAGS,
  revalidateRepositoryCache,
} from "../lib/cache/cache-tags";

type DestinationFilterArgs = {
  pagination: { page: number; pageSize: number };
  language: Language;
  where?: string;
  region?: string;
};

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

async function listDestinationsFilterImpl (args: DestinationFilterArgs) {
  const {
    pagination: { page, pageSize },
    language,
    where: cityName,
    region,
  } = args;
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
        coverImageId: { not: null },
      },
    },
  },
  select: {
    experiences: {
      where: {
        published: true,
        translations: { some: { language } },
        coverImageId: { not: null },
      },
      orderBy: [{ createdAt: "desc" }, { id: "desc" }],
      select: {
        coverImage: {
          select: { url: true, alt: true },
        },
      },
      take: 1,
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

  return {
    cities,
    totalItems,
    experienceCountByCity,
    page,
    pageSize,
  };
}

async function listDestinationRegionsImpl (language: Language) {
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

  return regions;
}

async function listLocationsImpl ({ language, where, ...args }: ListLocationsArgs = {}) {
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

async function getLocationByIdImpl (id: number, language?: Language) {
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

async function getCitiesImpl (query: string, language: Language) {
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

async function createLocationImpl (data: Prisma.LocationCreateArgs["data"]) {
  const location = await prisma.location.create({ data });
  revalidateRepositoryCache(
    REPOSITORY_CACHE_TAGS.cities,
    REPOSITORY_CACHE_TAGS.experiences,
  );
  return location;
}

async function updateLocationImpl (id: number, data: Prisma.LocationUpdateArgs["data"]) {
  const location = await prisma.location.update({ where: { id }, data });
  revalidateRepositoryCache(
    REPOSITORY_CACHE_TAGS.cities,
    REPOSITORY_CACHE_TAGS.experiences,
  );
  return location;
}

async function deleteLocationImpl (id: number) {
  const location = await prisma.location.delete({ where: { id } });
  revalidateRepositoryCache(
    REPOSITORY_CACHE_TAGS.cities,
    REPOSITORY_CACHE_TAGS.experiences,
  );
  return location;
}

export const listDestinationsFilter = withObservability(
  { module: "locations", operation: "listDestinationsFilter", layer: "repository" },
  listDestinationsFilterImpl,
);

export const listDestinationRegions = withObservability(
  { module: "locations", operation: "listDestinationRegions", layer: "repository" },
  listDestinationRegionsImpl,
);

export const listLocations = withObservability(
  { module: "locations", operation: "listLocations", layer: "repository" },
  listLocationsImpl,
);

export const getLocationById = withObservability(
  { module: "locations", operation: "getLocationById", layer: "repository" },
  getLocationByIdImpl,
);

export const getCities = withObservability(
  { module: "locations", operation: "getCities", layer: "repository" },
  getCitiesImpl,
);

export const createLocation = withObservability(
  { module: "locations", operation: "createLocation", layer: "repository" },
  createLocationImpl,
);

export const updateLocation = withObservability(
  { module: "locations", operation: "updateLocation", layer: "repository" },
  updateLocationImpl,
);

export const deleteLocation = withObservability(
  { module: "locations", operation: "deleteLocation", layer: "repository" },
  deleteLocationImpl,
);

