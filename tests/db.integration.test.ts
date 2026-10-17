import { randomUUID } from "node:crypto";
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it } from "vitest";
import type { Prisma } from "../app/generated/prisma/client";
import prisma from "../lib/prisma";
import {
  createExperience,
  deleteExperience,
  getExperienceById,
  listExperiences,
  updateExperience,
} from "../lib/db/experiences";
import {
  createUser,
  deleteUser,
  getUserByEmail,
  getUserById,
  updateUser,
} from "../lib/db/users";
import {
  createBooking,
  deleteBooking,
  getBookingById,
  listBookings,
  updateBooking,
} from "../lib/db/bookings";

let testRunId: string;

async function cleanUpTestRecords() {
  const emailPrefix = `lumina-it-${testRunId}-`;
  const slugPrefix = `lumina-it-${testRunId}-`;
  const [users, experiences] = await Promise.all([
    prisma.user.findMany({
      where: { email: { startsWith: emailPrefix } },
      select: { id: true },
    }),
    prisma.experience.findMany({
      where: { slug: { startsWith: slugPrefix } },
      select: { id: true, locationId: true },
    }),
  ]);
  const userIds = users.map(({ id }) => id);
  const experienceIds = experiences.map(({ id }) => id);
  const locationIds = experiences.flatMap(({ locationId }) => (locationId ? [locationId] : []));
  const bookingFilters: Prisma.BookingWhereInput[] = [];

  if (userIds.length) {
    bookingFilters.push({ userId: { in: userIds } });
  }

  if (experienceIds.length) {
    bookingFilters.push({ experienceId: { in: experienceIds } });
  }

  if (bookingFilters.length) {
    const bookings = await prisma.booking.findMany({
      where: { OR: bookingFilters },
      select: { id: true },
    });
    const bookingIds = bookings.map(({ id }) => id);

    if (bookingIds.length) {
      await prisma.payment.deleteMany({ where: { bookingId: { in: bookingIds } } });
      await prisma.booking.deleteMany({ where: { id: { in: bookingIds } } });
    }
  }

  if (experienceIds.length) {
    await prisma.review.deleteMany({ where: { experienceId: { in: experienceIds } } });
    await prisma.price.deleteMany({ where: { experienceId: { in: experienceIds } } });
    await prisma.image.deleteMany({ where: { experienceId: { in: experienceIds } } });
    await prisma.experience.deleteMany({ where: { id: { in: experienceIds } } });
  }

  if (locationIds.length) {
    await prisma.location.deleteMany({ where: { id: { in: locationIds } } });
  }

  await prisma.location.deleteMany({
    where: { name: { startsWith: `lumina-it-${testRunId}-location` } },
  });

  if (userIds.length) {
    await prisma.user.deleteMany({ where: { id: { in: userIds } } });
  }
}

describe("Prisma database helpers", () => {
  beforeAll(async () => {
    await prisma.$connect();
    await prisma.$queryRaw`SELECT 1`;
  });

  afterAll(async () => {
    await prisma.$disconnect();
  });

  beforeEach(() => {
    testRunId = randomUUID();
  });

  afterEach(async () => {
    await cleanUpTestRecords();
  });

  async function makeOwner() {
    return createUser({ email: `lumina-it-${testRunId}-owner@example.test` });
  }

  async function makeExperience(ownerId: number, slug = `lumina-it-${testRunId}-experience`) {
    return createExperience({
      slug,
      title: "Test experience",
      description: "An experience created by a PostgreSQL integration test.",
      owner: { connect: { id: ownerId } },
    });
  }

  describe("experiences", () => {
    it("lists experiences with images, price, location, and owner relations", async () => {
      const owner = await makeOwner();
      const location = await prisma.location.create({
        data: {
          name: `lumina-it-${testRunId}-location`,
          city: "Test city",
          country: "Test country",
        },
      });
      const experience = await makeExperience(owner.id);
      await prisma.image.create({
        data: { url: "https://example.test/experience.jpg", alt: "Test image", experienceId: experience.id },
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
        slug: `lumina-it-${testRunId}-experience`,
        title: "Test experience",
        description: "An experience created by a PostgreSQL integration test.",
        owner: { id: owner.id },
        reviews: [],
      });
      await expect(getExperienceById(-1)).resolves.toBeNull();
    });

    it("creates, updates, and deletes an experience", async () => {
      const owner = await makeOwner();
      const experience = await makeExperience(owner.id);

      const updated = await updateExperience(experience.id, {
        title: "Updated test experience",
        description: "The updated description.",
        published: true,
      });

      expect(updated).toMatchObject({
        id: experience.id,
        title: "Updated test experience",
        description: "The updated description.",
        published: true,
      });

      await expect(deleteExperience(experience.id)).resolves.toMatchObject({ id: experience.id });
      await expect(prisma.experience.findUnique({ where: { id: experience.id } })).resolves.toBeNull();
    });

    it("rejects a nonexistent owner and duplicate slugs", async () => {
      await expect(
        createExperience({
          slug: `lumina-it-${testRunId}-invalid-owner`,
          title: "Invalid owner",
          description: "This create should fail.",
          owner: { connect: { id: -1 } },
        }),
      ).rejects.toMatchObject({ code: "P2003" });

      const owner = await makeOwner();
      await makeExperience(owner.id);

      await expect(makeExperience(owner.id)).rejects.toMatchObject({ code: "P2002" });
    });
  });

  describe("users", () => {
    it("creates, reads, updates, and deletes a user", async () => {
      const email = `lumina-it-${testRunId}-user@example.test`;
      const user = await createUser({ email });

      await expect(getUserById(user.id)).resolves.toMatchObject({
        id: user.id,
        email,
        profile: null,
        experiences: [],
      });
      await expect(getUserByEmail(email)).resolves.toMatchObject({ id: user.id, email });

      const updated = await updateUser(user.id, { email: `lumina-it-${testRunId}-updated@example.test` });
      expect(updated.email).toBe(`lumina-it-${testRunId}-updated@example.test`);

      await expect(deleteUser(user.id)).resolves.toMatchObject({ id: user.id });
      await expect(getUserById(user.id)).resolves.toBeNull();
    });
  });

  describe("bookings", () => {
    it("creates, reads, lists, updates, and deletes bookings with their relations", async () => {
      const owner = await makeOwner();
      const guest = await createUser({ email: `lumina-it-${testRunId}-guest@example.test` });
      const experience = await makeExperience(owner.id);
      const startDate = new Date("2030-05-10T00:00:00.000Z");
      const endDate = new Date("2030-05-12T00:00:00.000Z");
      const booking = await createBooking({
        user: { connect: { id: guest.id } },
        experience: { connect: { id: experience.id } },
        startDate,
        endDate,
        guests: 2,
        totalCents: 25_000,
        status: "CONFIRMED",
      });

      await expect(getBookingById(booking.id)).resolves.toMatchObject({
        id: booking.id,
        user: { id: guest.id },
        experience: { id: experience.id },
        status: "CONFIRMED",
      });
      await expect(listBookings({ where: { id: booking.id } })).resolves.toMatchObject([
        { id: booking.id, user: { id: guest.id }, experience: { id: experience.id } },
      ]);

      const updated = await updateBooking(booking.id, { status: "CANCELLED" });
      expect(updated.status).toBe("CANCELLED");

      await expect(deleteBooking(booking.id)).resolves.toMatchObject({ id: booking.id });
      await expect(prisma.booking.findUnique({ where: { id: booking.id } })).resolves.toBeNull();
    });
  });
});
