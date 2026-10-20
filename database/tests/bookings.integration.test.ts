// import { describe, expect, it } from "vitest";
// import prisma from "@/database/lib/prisma";
// import {
//   createBooking,
//   deleteBooking,
//   getBookingById,
//   listBookings,
//   updateBooking,
// } from "@/database/repositories/bookings";
// import { createUser } from "@/database/repositories/users";
// import { useDatabaseTestContext } from "./test-helpers";

// describe("booking database helpers", () => {
//   const { getRunId, makeOwner, makeExperience } = useDatabaseTestContext();

//   it("creates, reads, lists, updates, and deletes bookings with their relations", async () => {
//     const runId = getRunId();
//     const owner = await makeOwner();
//     const guest = await createUser({ email: `lumina-it-${runId}-guest@example.test` });
//     const experience = await makeExperience(owner.id);
//     const startDate = new Date("2030-05-10T00:00:00.000Z");
//     const endDate = new Date("2030-05-12T00:00:00.000Z");
//     const booking = await createBooking({
//       user: { connect: { id: guest.id } },
//       experience: { connect: { id: experience.id } },
//       startDate,
//       endDate,
//       guests: 2,
//       totalCents: 25_000,
//       status: "CONFIRMED",
//     });

//     await expect(getBookingById(booking.id)).resolves.toMatchObject({
//       id: booking.id,
//       user: { id: guest.id },
//       experience: { id: experience.id },
//       status: "CONFIRMED",
//     });
//     await expect(listBookings({ where: { id: booking.id } })).resolves.toMatchObject([
//       { id: booking.id, user: { id: guest.id }, experience: { id: experience.id } },
//     ]);

//     const updated = await updateBooking(booking.id, { status: "CANCELLED" });
//     expect(updated.status).toBe("CANCELLED");

//     await expect(deleteBooking(booking.id)).resolves.toMatchObject({ id: booking.id });
//     await expect(prisma.booking.findUnique({ where: { id: booking.id } })).resolves.toBeNull();
//   });
// });
