// import { describe, expect, it } from "vitest";
// import prisma from "@/database/lib/prisma";
// import {
//   createExperience,
//   deleteExperience,
//   getExperienceById,
//   listExperiences,
//   updateExperience,
// } from "@/database/repositories/experiences";
// import { useDatabaseTestContext } from "./test-helpers";

// describe("experience database helpers", () => {
//   const { getRunId, makeOwner, makeExperience, makeTimelineLocation } = useDatabaseTestContext();

//   it("lists experiences with their images, price, location, and owner", async () => {
//     const runId = getRunId();
//     const owner = await makeOwner();
//     const location = await prisma.location.create({
//       data: {
//         translations: {
//           create: {
//             language: "en",
//             name: `lumina-it-${runId}-location`,
//             city: "Test city",
//             country: "Test country",
//           },
//         },
//       },
//     });
//     const experience = await makeExperience(owner.id);

//     await prisma.image.create({
//       data: {
//         url: "https://example.test/experience.jpg",
//         alt: "Test image",
//         experienceId: experience.id,
//       },
//     });
//     await prisma.price.create({
//       data: { amountCents: 12_500, currency: "USD", experienceId: experience.id },
//     });
//     await prisma.experience.update({
//       where: { id: experience.id },
//       data: { location: { connect: { id: location.id } } },
//     });

//     const listed = await listExperiences({ language: "en", where: { id: experience.id } });

//     expect(listed).toHaveLength(1);
//     expect(listed[0]).toMatchObject({
//       id: experience.id,
//       owner: { id: owner.id },
//       images: [{ url: "https://example.test/experience.jpg", alt: "Test image" }],
//       price: { amountCents: 12_500, currency: "USD" },
//       location: {
//         id: location.id,
//         translations: [{
//           language: "en",
//           city: "Test city",
//           country: "Test country",
//         }],
//       },
//     });
//   });

//   it("fetches an existing experience and returns null for an unknown ID", async () => {
//     const owner = await makeOwner();
//     const experience = await makeExperience(owner.id);
//     const timelineLocation = await makeTimelineLocation();
//     await prisma.experienceTranslation.create({
//       data: {
//         experienceId: experience.id,
//         language: "fa",
//         title: "تجربه آزمایشی",
//         description: "توضیحات تجربه آزمایشی.",
//       },
//     });
//     const feature = await prisma.experienceFeature.create({
//       data: {
//         translations: {
//           create: [
//             { language: "en", description: "Private transfer" },
//             { language: "fa", description: "ترانسفر خصوصی" },
//           ],
//         },
//       },
//     });
//     await prisma.experienceFeatureAssignment.create({
//       data: { experienceId: experience.id, featureId: feature.id },
//     });
//     await prisma.experienceTimeline.create({
//       data: {
//         experienceId: experience.id,
//         position: 0,
//         locationId: timelineLocation.id,
//         translations: {
//           create: [
//             { language: "en", time: "18:30", description: "Transfer to the marina." },
//             { language: "fa", time: "۱۸:۳۰", description: "حرکت به سمت اسکله." },
//           ],
//         },
//       },
//     });

//     await expect(getExperienceById(experience.id, "en")).resolves.toMatchObject({
//       id: experience.id,
//       slug: `lumina-it-${getRunId()}-experience`,
//       translations: [{
//         language: "en",
//         title: "Test experience",
//         description: "An experience created by a PostgreSQL integration test.",
//       }],
//       features: [{
//         feature: { translations: [{ language: "en", description: "Private transfer" }] },
//       }],
//       timeline: [{
//         translations: [{
//           language: "en",
//           time: "18:30",
//           description: "Transfer to the marina.",
//         }],
//       }],
//       owner: { id: owner.id },
//       reviews: [],
//     });
//     await expect(getExperienceById(experience.id, "fa")).resolves.toMatchObject({
//       translations: [{
//         language: "fa",
//         title: "تجربه آزمایشی",
//         description: "توضیحات تجربه آزمایشی.",
//       }],
//       features: [{
//         feature: { translations: [{ language: "fa", description: "ترانسفر خصوصی" }] },
//       }],
//       timeline: [{
//         translations: [{
//           language: "fa",
//           time: "۱۸:۳۰",
//           description: "حرکت به سمت اسکله.",
//         }],
//       }],
//     });
//     await expect(getExperienceById(-1, "en")).resolves.toBeNull();
//     await expect(listExperiences({
//       language: "fa",
//       where: { id: experience.id },
//     })).resolves.toMatchObject([{
//       translations: [{ language: "fa" }],
//       features: [{ feature: { translations: [{ language: "fa" }] } }],
//       timeline: [{ translations: [{ language: "fa" }] }],
//     }]);
//     await expect(listExperiences({
//       language: "fa",
//       where: { translations: { none: { language: "fa" } } },
//     })).resolves.toEqual([]);
//   });

//   it("creates, updates, and deletes an experience", async () => {
//     const owner = await makeOwner();
//     const experience = await makeExperience(owner.id);
//     const timelineLocation = await makeTimelineLocation();

//     const updated = await updateExperience(experience.id, {
//       translations: {
//         upsert: {
//           where: {
//             experienceId_language: { experienceId: experience.id, language: "en" },
//           },
//           create: {
//             language: "en",
//             title: "Updated test experience",
//             description: "The updated description.",
//           },
//           update: {
//             title: "Updated test experience",
//             description: "The updated description.",
//           },
//         },
//         create: {
//           language: "fa",
//           title: "تجربه به‌روزشده",
//           description: "توضیحات به‌روزشده.",
//         },
//       },
//       features: {
//         create: [
//           {
//             feature: {
//               create: {
//                 icon: "car",
//                 translations: {
//                   create: [
//                     { language: "en", description: "Private transfer" },
//                     { language: "fa", description: "ترانسفر خصوصی" },
//                   ],
//                 },
//               },
//             },
//           },
//           {
//             feature: {
//               create: {
//                 icon: "drink",
//                 translations: {
//                   create: [
//                     { language: "en", description: "Open-bar service" },
//                     { language: "fa", description: "پذیرایی" },
//                   ],
//                 },
//               },
//             },
//           },
//         ],
//       },
//       timeline: {
//         create: [{
//           position: 0,
//           locationId: timelineLocation.id,
//           translations: {
//             create: [
//               {
//                 language: "en",
//                 time: "18:30",
//                 description: "Transfer to the marina.",
//               },
//               {
//                 language: "fa",
//                 time: "۱۸:۳۰",
//                 description: "حرکت به سمت اسکله.",
//               },
//             ],
//           },
//         }],
//       },
//       published: true,
//     });

//     expect(updated).toMatchObject({
//       id: experience.id,
//       translations: [{
//         language: "en",
//         title: "Updated test experience",
//         description: "The updated description.",
//       }, {
//         language: "fa",
//         title: "تجربه به‌روزشده",
//         description: "توضیحات به‌روزشده.",
//       }],
//       timeline: [{
//         position: 0,
//         translations: [
//           {
//             language: "en",
//             time: "18:30",
//             description: "Transfer to the marina.",
//           },
//           {
//             language: "fa",
//             time: "۱۸:۳۰",
//             description: "حرکت به سمت اسکله.",
//           },
//         ],
//       }],
//       published: true,
//     });

//     const featureAssignments = [...await prisma.experienceFeatureAssignment.findMany({
//       where: { experienceId: experience.id },
//       include: { feature: { include: { translations: true } } },
//     })].sort((a, b) => (a.feature.icon ?? "").localeCompare(b.feature.icon ?? ""));
//     expect(featureAssignments).toMatchObject([
//       {
//         feature: {
//           icon: "car",
//           translations: [
//             { language: "en", description: "Private transfer" },
//             { language: "fa", description: "ترانسفر خصوصی" },
//           ],
//         },
//       },
//       {
//         feature: {
//           icon: "drink",
//           translations: [
//             { language: "en", description: "Open-bar service" },
//             { language: "fa", description: "پذیرایی" },
//           ],
//         },
//       },
//     ]);
//     const reusableFeature = featureAssignments.find(({ feature }) => feature.icon === "car");
//     if (!reusableFeature) {
//       throw new Error("Expected the created car feature assignment.");
//     }

//     const secondExperience = await makeExperience(
//       owner.id,
//       `lumina-it-${getRunId()}-second-experience`,
//     );
//     await prisma.experienceFeatureAssignment.create({
//       data: {
//         experienceId: secondExperience.id,
//         featureId: reusableFeature.featureId,
//       },
//     });

//     const secondExperienceWithFeature = await prisma.experienceFeatureAssignment.findFirst({
//       where: { experienceId: secondExperience.id },
//       include: { feature: { include: { translations: true } } },
//     });
//     expect(secondExperienceWithFeature?.feature).toMatchObject({
//       id: reusableFeature.featureId,
//       icon: "car",
//     });
//     expect(secondExperienceWithFeature?.feature?.translations).toEqual(expect.arrayContaining([
//       expect.objectContaining({ language: "en", description: "Private transfer" }),
//       expect.objectContaining({ language: "fa", description: "ترانسفر خصوصی" }),
//     ]));
//     await expect(prisma.experienceFeatureAssignment.create({
//       data: {
//         experienceId: experience.id,
//         featureId: reusableFeature.featureId,
//       },
//     })).rejects.toMatchObject({ code: "P2002" });

//     await expect(deleteExperience(experience.id)).resolves.toMatchObject({ id: experience.id });
//     await expect(prisma.experience.findUnique({ where: { id: experience.id } })).resolves.toBeNull();
//   });

//   it("rejects a nonexistent owner and duplicate slugs", async () => {
//     const runId = getRunId();

//     await expect(
//       createExperience({
//         slug: `lumina-it-${runId}-invalid-owner`,
//         translations: {
//           create: {
//             language: "en",
//             title: "Invalid owner",
//             description: "This create should fail.",
//           },
//         },
//         owner: { connect: { id: -1 } },
//       }),
//     ).rejects.toMatchObject({ code: "P2025" });

//     const owner = await makeOwner();
//     await makeExperience(owner.id);

//     await expect(makeExperience(owner.id)).rejects.toMatchObject({ code: "P2002" });
//   });
// });
