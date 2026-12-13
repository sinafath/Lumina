import "server-only";
import "dotenv/config";
import { Language } from "../../generated/prisma/client";
import prisma from "../../prisma/prisma";

const geographicRegions = [
  {
    slug: "middle-east",
    nameEn: "Middle East",
    nameFa: "خاورمیانه",
    cities: ["Dubai", "Kish"],
  },
  {
    slug: "western-asia",
    nameEn: "Western Asia",
    nameFa: "غرب آسیا",
    cities: ["Istanbul"],
  },
] as const;

async function main() {
  const cityNames = geographicRegions.flatMap(({ cities }) => cities);
  const cityRecords = await prisma.city.findMany({
    where: {
      translations: {
        some: { language: Language.en, name: { in: cityNames } },
      },
    },
    select: {
      id: true,
      translations: {
        where: { language: Language.en },
        select: { name: true },
        take: 1,
      },
    },
  });
  const cityIds = new Map(
    cityRecords.flatMap((city) =>
      city.translations[0] ? [[city.translations[0].name, city.id] as const] : [],
    ),
  );
  const missingCities = cityNames.filter((name) => !cityIds.has(name));
  if (missingCities.length > 0) {
    throw new Error(
      `Cannot seed geographic regions; cities are missing: ${missingCities.join(", ")}`,
    );
  }

  const regionIds = new Map<string, number>();
  for (const region of geographicRegions) {
    const translations = [
      { language: Language.en, name: region.nameEn },
      { language: Language.fa, name: region.nameFa },
    ];
    const existingRegion = await prisma.region.findFirst({
      where: { slug: region.slug },
      select: { id: true },
    });

    const savedRegion = existingRegion
      ? await prisma.region.update({
          where: { id: existingRegion.id },
          data: {
            translations: {
              createMany: { data: translations, skipDuplicates: true },
            },
          },
          select: { id: true },
        })
      : await prisma.region.create({
          data: {
            slug: region.slug,
            translations: { create: translations },
          },
          select: { id: true },
        });
    regionIds.set(region.slug, savedRegion.id);
  }

  const memberships = geographicRegions.flatMap((region) => {
    const regionId = regionIds.get(region.slug);
    if (regionId === undefined) {
      throw new Error(`Region "${region.slug}" was not created.`);
    }

    return region.cities.map((cityName) => {
      const cityId = cityIds.get(cityName);
      if (cityId === undefined) {
        throw new Error(`City "${cityName}" was not found.`);
      }
      return prisma.cityRegion.upsert({
        where: { cityId_regionId: { cityId, regionId } },
        update: {},
        create: { cityId, regionId },
      });
    });
  });
  await prisma.$transaction(memberships);

  console.log(
    `Ensured ${geographicRegions.length} geographic regions and ${memberships.length} city-region memberships.`,
  );
}

main()
  .catch((error) => {
    console.error("Geographic region seeding failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
