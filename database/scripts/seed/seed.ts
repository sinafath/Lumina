import { Language, Role, PricePeriod } from "../../generated/prisma/client";
import dubaiExperiences from "./dubai.json";
import istanbulExperiences from "./istanbul.json";
import kishExperiences from "./kish.json";
import prisma from "../../prisma/prisma";

const allowedCategorySlugs = ["art", "wellness", "photography", "water"] as const;
const allowedCategorySet = new Set<string>(allowedCategorySlugs);

type ExperienceSeed = (typeof dubaiExperiences)[number];

const cityData: {
  nameEn: string;
  nameFa: string;
  lat: number;
  lng: number;
  experiences: ExperienceSeed[];
}[] = [
  {
    nameEn: "Dubai",
    nameFa: "دبی",
    lat: 25.2048,
    lng: 55.2708,
    experiences: dubaiExperiences,
  },
  {
    nameEn: "Istanbul",
    nameFa: "استانبول",
    lat: 41.0082,
    lng: 28.9784,
    experiences: istanbulExperiences,
  },
  {
    nameEn: "Kish",
    nameFa: "کیش",
    lat: 26.532,
    lng: 53.973,
    experiences: kishExperiences,
  },
];

async function main() {
  for (const city of cityData) {
    if (city.experiences.length !== 14) {
      throw new Error(`${city.nameEn} must have exactly 14 seeded experiences.`);
    }

    const invalidCategory = city.experiences.find(
      (item) => !allowedCategorySet.has(item.category),
    );
    if (invalidCategory) {
      throw new Error(
        `${city.nameEn} experience "${invalidCategory.slug}" uses unsupported category "${invalidCategory.category}".`,
      );
    }
  }

  const cityExperiences = cityData.flatMap((city, cityIndex) =>
    city.experiences.map((item) => ({ item, cityIndex })),
  );
  const experiencesData = cityExperiences.map(({ item }) => item);
  const existingRecordCounts = [
    await prisma.user.count(),
    await prisma.profile.count(),
    await prisma.experience.count(),
    await prisma.experienceFeature.count(),
    await prisma.experienceFeatureAssignment.count(),
    await prisma.experienceFeatureTranslation.count(),
    await prisma.experienceTimeline.count(),
    await prisma.experienceTimelineTranslation.count(),
    await prisma.image.count({ where: { categoryId: null } }),
    await prisma.location.count(),
    await prisma.city.count(),
    await prisma.cityTranslation.count(),
    await prisma.locationTranslation.count(),
    await prisma.booking.count(),
    await prisma.bookmark.count(),
    await prisma.review.count(),
    await prisma.tag.count(),
    await prisma.tagTranslation.count(),
    await prisma.price.count(),
    await prisma.availability.count(),
    await prisma.payment.count(),
    await prisma.category.count({
      where: { slug: { notIn: [...allowedCategorySlugs] } },
    }),
  ];

  if (existingRecordCounts.some((count) => count > 0)) {
    if (process.env.RESET_DATABASE !== "true") {
      console.log(
        "Database contains data; set RESET_DATABASE=true to clear existing data and remove categories outside the seed set.",
      );
      return;
    }

    console.log(
      "Clearing existing data and removing categories outside the seed set...",
    );
    await prisma.$transaction([
      prisma.payment.deleteMany(),
      prisma.booking.deleteMany(),
      prisma.bookmark.deleteMany(),
      prisma.review.deleteMany(),
      prisma.availability.deleteMany(),
      prisma.price.deleteMany(),
      prisma.experienceFeatureAssignment.deleteMany(),
      prisma.experienceTimelineTranslation.deleteMany(),
      prisma.experienceTimeline.deleteMany(),
      prisma.experienceTranslation.deleteMany(),
      prisma.profile.deleteMany(),
      prisma.image.updateMany({
        where: { categoryId: { not: null }, experienceId: { not: null } },
        data: { experienceId: null },
      }),
      prisma.image.deleteMany({ where: { categoryId: null } }),
      prisma.experience.deleteMany(),
      prisma.category.deleteMany({
        where: { slug: { notIn: [...allowedCategorySlugs] } },
      }),
      prisma.experienceFeatureTranslation.deleteMany(),
      prisma.experienceFeature.deleteMany(),
      prisma.locationTranslation.deleteMany(),
      prisma.location.deleteMany(),
      prisma.cityTranslation.deleteMany(),
      prisma.city.deleteMany(),
      prisma.tagTranslation.deleteMany(),
      prisma.tag.deleteMany(),
      prisma.user.deleteMany(),
    ], { timeout: 120_000 });
  }

  console.log(`🚀 Seeding ${experiencesData.length} city experiences...`);

  const host = await prisma.user.upsert({
    where: { email: "main-host@example.com" },
    update: {},
    create: {
      email: "main-host@example.com",
      role: Role.HOST,
      profile: { create: { name: "Tour Operator" } },
    },
  });

  const reviewer1 = await prisma.user.upsert({
    where: { email: "sarah.dev@example.com" },
    update: {},
    create: {
      email: "sarah.dev@example.com",
      role: Role.USER,
      profile: { create: { name: "Sarah" } },
    },
  });

  const reviewer2 = await prisma.user.upsert({
    where: { email: "alex.trip@example.com" },
    update: {},
    create: {
      email: "alex.trip@example.com",
      role: Role.USER,
      profile: { create: { name: "Alex" } },
    },
  });

  const categoryTranslationsFa: Record<string, string> = {
    art: "هنر",
    wellness: "سلامتی و یوگا",
    photography: "عکاسی",
    water: "ورزش‌های آبی",
  };
  const uniqueCategories = Array.from(
    new Set(experiencesData.map((item) => item.category)),
  );
  if (allowedCategorySlugs.some((slug) => !uniqueCategories.includes(slug))) {
    throw new Error(
      "Every allowed category must be used by at least one experience.",
    );
  }
  for (const catSlug of uniqueCategories) {
    const formattedNameEn = catSlug.charAt(0).toUpperCase() + catSlug.slice(1);
    const formattedNameFa = categoryTranslationsFa[catSlug] || formattedNameEn;
    
    await prisma.category.upsert({
      where: { slug: catSlug },
      update: {},
      create: {
        slug: catSlug,
        translations: {
          create: [
            { language: Language.en, name: formattedNameEn },
            { language: Language.fa, name: formattedNameFa },
          ],
        },
      },
    });
  }
  const cities = await Promise.all(
    cityData.map((item) =>
      prisma.city.create({
        data: {
          translations: {
            create: [
              { language: Language.en, name: item.nameEn },
              { language: Language.fa, name: item.nameFa },
            ],
          },
        },
      }),
    ),
  );

  const getRandomFutureDate = (startOffsetDays = 0, maxOffsetDays = 90) => {
    const randomDays = startOffsetDays + Math.floor(Math.random() * (maxOffsetDays - startOffsetDays));
    const date = new Date();
    date.setDate(date.getDate() + randomDays);
    return date;
  };

  for (let i = 0; i < cityExperiences.length; i++) {
    const { item, cityIndex } = cityExperiences[i];
    const generatedSlug = `${item.slug}-${i + 1}`;
    const city = cities[cityIndex];
    const cityCoordinates = cityData[cityIndex];

    const location = await prisma.location.create({
      data: {
        lat: cityCoordinates.lat + (Math.random() - 0.5) * 0.1,
        lng: cityCoordinates.lng + (Math.random() - 0.5) * 0.1,
        cityId: city.id,
        translations: {
          create: [
            { language: Language.en, name: `Location for ${item.enTitle}`, cityId: city.id },
            { language: Language.fa, name: `محل برگزاری ${item.faTitle}`, cityId: city.id },
          ],
        },
      },
    });

    const availabilitiesToCreate = [];
    const availabilityCount = Math.floor(Math.random() * 3) + 1;
    
    for (let a = 0; a < availabilityCount; a++) {
      const avStart = getRandomFutureDate(a * 30, (a + 1) * 30);
      const avEnd = new Date(avStart);
      avEnd.setDate(avEnd.getDate() + Math.floor(Math.random() * 21) + 10);
      availabilitiesToCreate.push({
        startDate: avStart,
        endDate: avEnd,
        spotCount: Math.floor(Math.random() * 15) + 5, 
      });
    }

    await prisma.experience.upsert({
      where: { slug: generatedSlug },
      update: {
        published: true,
        categories: {
          set: [{ slug: item.category }],
        },
      },
      create: {
        slug: generatedSlug,
        ownerId: host.id,
        locationId: location.id,
        published: true,
        categories: {
          connect: [{ slug: item.category }],
        },
        translations: {
          create: [
            { language: Language.en, title: item.enTitle, description: item.enDesc },
            { language: Language.fa, title: item.faTitle, description: item.faDesc },
          ],
        },
        prices: {
          create: [
            {
              amountCents: item.priceCents,
              currency: "USD",
              period: PricePeriod.PER_PERSON,
            },
          ],
        },
        availability: {
          create: availabilitiesToCreate,
        },
        timeline: {
          create: item.timelineEn.map((t, idx) => ({
            position: idx + 1,
            locationId: location.id,
            translations: {
              create: [
                {
                  language: Language.en,
                  time: t.time,
                  description: t.description,
                },
                {
                  language: Language.fa,
                  time: item.timelineFa[idx]?.time ?? t.time,
                  description: item.timelineFa[idx]?.description ?? t.description,
                },
              ],
            },
          })),
        },
        reviews: {
          create: [
            {
              rating: 5,
              body: `Amazing experience! Truly loved the "${item.enTitle}". Highly recommended.`,
              userId: reviewer1.id,
            },
            {
              rating: 4,
              body: `تجربه فوق‌العاده‌ای بود! «${item.faTitle}» ارزش وقت گذاشتن را داشت.`,
              userId: reviewer2.id,
            },
          ],
        },
      },
    });
  }

  console.log(`✅ All ${experiencesData.length} city experiences with random 3-month availabilities seeded successfully!`);
}

main()
  .catch((e) => {
    console.error("❌ Seeding error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
