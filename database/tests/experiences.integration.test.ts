import { describe, expect, it } from "vitest";
import prisma from "@/database/lib/prisma";
import {
  createExperience,
  deleteExperience,
  getExperienceById,
  listExperiences,
  updateExperience,
} from "@/database/repositories/experiences";
import { useDatabaseTestContext } from "./test-helpers";

describe("experience database helpers", () => {
  const { getRunId, makeOwner, makeExperience } = useDatabaseTestContext();

  it("lists experiences with their images, price, location, and owner", async () => {
    const runId = getRunId();
    const owner = await makeOwner();
    const location = await prisma.location.create({
      data: {
        name: `lumina-it-${runId}-location`,
        city: "Test city",
        country: "Test country",
      },
    });
    const experience = await makeExperience(owner.id);

    await prisma.image.create({
      data: {
        url: "https://example.test/experience.jpg",
        alt: "Test image",
        experienceId: experience.id,
      },
    });
    await prisma.price.create({
      data: { amountCents: 12_500, currency: "USD", experienceId: experience.id },
    });
    await prisma.experience.update({
      where: { id: experience.id },
      data: { location: { connect: { id: location.id } } },
    });

    const listed = await listExperiences({ where: { id: experience.id } });

    expect(listed).toHaveLength(1);
    expect(listed[0]).toMatchObject({
      id: experience.id,
      owner: { id: owner.id },
      images: [{ url: "https://example.test/experience.jpg", alt: "Test image" }],
      price: { amountCents: 12_500, currency: "USD" },
      location: { id: location.id, city: "Test city", country: "Test country" },
    });
  });

  it("fetches an existing experience and returns null for an unknown ID", async () => {
    const owner = await makeOwner();
    const experience = await makeExperience(owner.id);

    await expect(getExperienceById(experience.id)).resolves.toMatchObject({
      id: experience.id,
      slug: `lumina-it-${getRunId()}-experience`,
      translations: [{
        language: "en",
        title: "Test experience",
        description: "An experience created by a PostgreSQL integration test.",
      }],
      owner: { id: owner.id },
      reviews: [],
    });
    await expect(getExperienceById(-1)).resolves.toBeNull();
  });

  it("creates, updates, and deletes an experience", async () => {
    const owner = await makeOwner();
    const experience = await makeExperience(owner.id);

    const updated = await updateExperience(experience.id, {
      translations: {
        upsert: {
          where: {
            experienceId_language: { experienceId: experience.id, language: "en" },
          },
          create: {
            language: "en",
            title: "Updated test experience",
            description: "The updated description.",
          },
          update: {
            title: "Updated test experience",
            description: "The updated description.",
          },
        },
      },
      published: true,
    });

    expect(updated).toMatchObject({
      id: experience.id,
      translations: [{
        language: "en",
        title: "Updated test experience",
        description: "The updated description.",
      }],
      published: true,
    });

    await expect(deleteExperience(experience.id)).resolves.toMatchObject({ id: experience.id });
    await expect(prisma.experience.findUnique({ where: { id: experience.id } })).resolves.toBeNull();
  });

  it("rejects a nonexistent owner and duplicate slugs", async () => {
    const runId = getRunId();

    await expect(
      createExperience({
        slug: `lumina-it-${runId}-invalid-owner`,
        translations: {
          create: {
            language: "en",
            title: "Invalid owner",
            description: "This create should fail.",
          },
        },
        owner: { connect: { id: -1 } },
      }),
    ).rejects.toMatchObject({ code: "P2025" });

    const owner = await makeOwner();
    await makeExperience(owner.id);

    await expect(makeExperience(owner.id)).rejects.toMatchObject({ code: "P2002" });
  });
});
