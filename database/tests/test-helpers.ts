// import { randomUUID } from "node:crypto";
// import { afterAll, afterEach, beforeAll, beforeEach } from "vitest";
// import type { Prisma } from "@/database/generated/prisma/client";
// import prisma from "@/database/lib/prisma";
// import { createExperience } from "@/database/repositories/experiences";
// import { createUser } from "@/database/repositories/users";

// export function useDatabaseTestContext() {
//   let runId: string;

//   beforeAll(async () => {
//     await prisma.$connect();
//     await prisma.$queryRaw`SELECT 1`;
//   });

//   afterAll(async () => {
//     await prisma.$disconnect();
//   });

//   beforeEach(() => {
//     runId = randomUUID();
//   });

//   afterEach(async () => {
//     await cleanUpTestRecords(runId);
//   });

//   function getRunId() {
//     return runId;
//   }

//   function makeOwner() {
//     return createUser({ email: `lumina-it-${getRunId()}-owner@example.test` });
//   }

//   function makeTimelineLocation() {
//     return prisma.location.create({
//       data: {
//         translations: {
//           create: [
//             {
//               language: "en",
//               name: `lumina-it-${getRunId()}-location-timeline`,
//               city: "Test city",
//               country: "Test country",
//             },
//             {
//               language: "fa",
//               name: `آزمایش-مکان-${getRunId()}`,
//               city: "شهر آزمایشی",
//               country: "کشور آزمایشی",
//             },
//           ],
//         },
//       },
//     });
//   }

//   function makeExperience(ownerId: number, slug = `lumina-it-${getRunId()}-experience`) {
//     return createExperience({
//       slug,
//       translations: {
//         create: {
//           language: "en",
//           title: "Test experience",
//           description: "An experience created by a PostgreSQL integration test.",
//         },
//       },
//       owner: { connect: { id: ownerId } },
//     });
//   }

//   return { getRunId, makeOwner, makeExperience, makeTimelineLocation };
// }

// async function cleanUpTestRecords(runId: string) {
//   const prefix = `lumina-it-${runId}-`;
//   const [users, experiences] = await Promise.all([
//     prisma.user.findMany({
//       where: { email: { startsWith: prefix } },
//       select: { id: true },
//     }),
//     prisma.experience.findMany({
//       where: { slug: { startsWith: prefix } },
//       select: { id: true, locationId: true },
//     }),
//   ]);
//   const userIds = users.map(({ id }) => id);
//   const experienceIds = experiences.map(({ id }) => id);
//   const timelineLocations = experienceIds.length
//     ? await prisma.experienceTimeline.findMany({
//         where: { experienceId: { in: experienceIds } },
//         select: { locationId: true },
//       })
//     : [];
//   const locationIds = [...new Set([
//     ...experiences.flatMap(({ locationId }) => (locationId ? [locationId] : [])),
//     ...timelineLocations.map(({ locationId }) => locationId),
//   ])];
//   const bookingFilters: Prisma.BookingWhereInput[] = [];
//   const featureAssignments = experienceIds.length
//     ? await prisma.experienceFeatureAssignment.findMany({
//         where: { experienceId: { in: experienceIds } },
//         select: { featureId: true },
//       })
//     : [];
//   const featureIds = [...new Set(featureAssignments.map(({ featureId }) => featureId))];

//   if (userIds.length) {
//     bookingFilters.push({ userId: { in: userIds } });
//   }

//   if (experienceIds.length) {
//     bookingFilters.push({ experienceId: { in: experienceIds } });
//   }

//   if (bookingFilters.length) {
//     const bookings = await prisma.booking.findMany({
//       where: { OR: bookingFilters },
//       select: { id: true },
//     });
//     const bookingIds = bookings.map(({ id }) => id);

//     if (bookingIds.length) {
//       await prisma.payment.deleteMany({ where: { bookingId: { in: bookingIds } } });
//       await prisma.booking.deleteMany({ where: { id: { in: bookingIds } } });
//     }
//   }

//   if (experienceIds.length) {
//     await prisma.review.deleteMany({ where: { experienceId: { in: experienceIds } } });
//     await prisma.price.deleteMany({ where: { experienceId: { in: experienceIds } } });
//     await prisma.image.deleteMany({ where: { experienceId: { in: experienceIds } } });
//     await prisma.experience.deleteMany({ where: { id: { in: experienceIds } } });
//   }

//   if (featureIds.length) {
//     await prisma.experienceFeature.deleteMany({
//       where: {
//         id: { in: featureIds },
//         experiences: { none: {} },
//       },
//     });
//   }

//   if (locationIds.length) {
//     await prisma.location.deleteMany({ where: { id: { in: locationIds } } });
//   }

//   await prisma.location.deleteMany({
//     where: {
//       translations: {
//         some: { name: { startsWith: `${prefix}location` } },
//       },
//     },
//   });

//   if (userIds.length) {
//     await prisma.user.deleteMany({ where: { id: { in: userIds } } });
//   }
// }
