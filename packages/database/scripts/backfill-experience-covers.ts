import "server-only";
import "dotenv/config";
import prisma from "../prisma/prisma";

// Sets coverImageId for experiences that have no cover image yet.
// Uses the first image linked to the experience (oldest by createdAt, then id).
// It does not delete or change any other image.

async function backfillExperienceCovers() {
  const experiences = await prisma.experience.findMany({
    where: { coverImageId: null },
    select: { id: true, slug: true },
    orderBy: { id: "asc" },
  });

  let updated = 0;
  let skipped = 0;

  for (const experience of experiences) {
    const firstImage = await prisma.image.findFirst({
      where: { experienceId: experience.id },
      orderBy: [{ createdAt: "asc" }, { id: "asc" }],
      select: { id: true, url: true },
    });

    if (!firstImage) {
      skipped += 1;
      console.log(`Skipped ${experience.slug} (id ${experience.id}): no images`);
      continue;
    }

    await prisma.experience.update({
      where: { id: experience.id },
      data: { coverImageId: firstImage.id },
    });

    updated += 1;
    console.log(
      `Updated ${experience.slug} (id ${experience.id}): coverImageId = ${firstImage.id}`,
    );
  }

  console.log(
    `Done. Found ${experiences.length} experiences without cover. Updated ${updated}. Skipped ${skipped}.`,
  );
}

backfillExperienceCovers()
  .catch((error) => {
    console.error("Backfill failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
