import { Language, Role, PricePeriod } from "../../generated/prisma/client";
import experiencesData from "./experiences.json";
import prisma from "../../prisma/prisma";

async function main() {
  const existingRecordCounts = await Promise.all([
    prisma.user.count(),
    prisma.profile.count(),
    prisma.experience.count(),
    prisma.experienceFeature.count(),
    prisma.experienceFeatureAssignment.count(),
    prisma.experienceFeatureTranslation.count(),
    prisma.experienceTimeline.count(),
    prisma.experienceTimelineTranslation.count(),
    prisma.image.count(),
    prisma.location.count(),
    prisma.city.count(),
    prisma.cityTranslation.count(),
    prisma.locationTranslation.count(),
    prisma.booking.count(),
    prisma.bookmark.count(),
    prisma.review.count(),
    prisma.category.count(),
    prisma.categoryTranslation.count(),
    prisma.tag.count(),
    prisma.tagTranslation.count(),
    prisma.price.count(),
    prisma.availability.count(),
    prisma.payment.count(),
  ]);

  if (existingRecordCounts.some((count) => count > 0)) {
    console.log("Database is not empty; skipping seed.");
    return;
  }

  console.log(`🚀 Seeding ${experiencesData.length} AI-generated experiences...`);

  // ۱. ساخت یا دریافت Host
  const host = await prisma.user.upsert({
    where: { email: "main-host@example.com" },
    update: {},
    create: {
      email: "main-host@example.com",
      role: Role.HOST,
      profile: { create: { name: "Tour Operator" } },
    },
  });

  // ساخت یا دریافت کاربران تستی برای Review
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
    sailing: "قایق‌سواری",
    culture: "فرهنگی",
    adventure: "ماجراجویی",
    sightseeing: "دیدنی‌ها",
    food: "غذا و خوراک",
    nature: "طبیعت‌گردی",
    art: "هنر",
    wellness: "سلامتی و یوگا",
    photography: "عکاسی",
    water: "ورزش‌های آبی",
  };

  // ۲. استخراج و ایجاد/آپدیت دسته‌بندی‌های یکتا به همراه ترجمه‌ها
  const uniqueCategories = Array.from(new Set(experiencesData.map((item) => item.category)));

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

  // ۳. ساخت یا پیدا کردن City (هماهنگ با دبی)
  let city = await prisma.city.findFirst({
    where: {
      translations: {
        some: { name: "Dubai" },
      },
    },
  });

  if (!city) {
    city = await prisma.city.create({
      data: {
        translations: {
          create: [
            { language: Language.en, name: "Dubai" },
            { language: Language.fa, name: "دبی" },
          ],
        },
      },
    });
  }

  // تابع کمکی برای تولید تاریخ تصادفی در ۳ ماه آینده (بین ۰ تا ۹۰ روز بعد)
  const getRandomFutureDate = (startOffsetDays = 0, maxOffsetDays = 90) => {
    const randomDays = startOffsetDays + Math.floor(Math.random() * (maxOffsetDays - startOffsetDays));
    const date = new Date();
    date.setDate(date.getDate() + randomDays);
    return date;
  };

  // ۴. اینسرت یا آپدیت کردن تجربه‌ها همراه با اتصال دسته‌بندی، Availability تصادفی و سایر روابط
  for (let i = 0; i < experiencesData.length; i++) {
    const item = experiencesData[i];
    const generatedSlug = `${item.slug}-${i + 1}`;

    const location = await prisma.location.create({
      data: {
        lat: 25.2048 + (Math.random() - 0.5) * 0.1,
        lng: 55.2708 + (Math.random() - 0.5) * 0.1,
        cityId: city.id,
        translations: {
          create: [
            { language: Language.en, name: `Location for ${item.enTitle}`, cityId: city.id },
            { language: Language.fa, name: `محل برگزاری ${item.faTitle}`, cityId: city.id },
          ],
        },
      },
    });

    // تولید چند بازه زمانی مختلف (بین ۱ تا ۳ بازه Availability تصادفی برای هر تجربه)
    const availabilitiesToCreate = [];
    const availabilityCount = Math.floor(Math.random() * 3) + 1;
    
    for (let a = 0; a < availabilityCount; a++) {
      const avStart = getRandomFutureDate(a * 30, (a + 1) * 30);
      const avEnd = new Date(avStart);
      avEnd.setDate(avEnd.getDate() + Math.floor(Math.random() * 21) + 10); // بازه تصادفی ۱۰ تا ۳۰ روزه
      
      availabilitiesToCreate.push({
        startDate: avStart,
        endDate: avEnd,
        spotCount: Math.floor(Math.random() * 15) + 5, // ظرفیت رندوم بین ۵ تا ۲۰ نفر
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
        // درج بازه‌های Availability تصادفی (۱۰ تا ۳۰ روزه) در ۳ ماه آینده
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

  console.log(`✅ All ${experiencesData.length} experiences with random 3-month availabilities seeded successfully!`);
}

main()
  .catch((e) => {
    console.error("❌ Seeding error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
