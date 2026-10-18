import prisma from "../lib/prisma";
import type { Prisma } from "@/database/generated/prisma/client";

/**
 * Booking helpers
 */

export async function listBookings({ take, skip, where, orderBy }: { take?: number; skip?: number; where?: Prisma.BookingWhereInput; orderBy?: Prisma.BookingOrderByWithRelationInput } = {}) {
  return prisma.booking.findMany({ take, skip, where, orderBy, include: { user: true, experience: true, payment: true } });
}

export async function getBookingById(id: number) {
  return prisma.booking.findUnique({ where: { id }, include: { user: true, experience: true, payment: true } });
}

export async function createBooking(data: Prisma.BookingCreateArgs["data"]) {
  return prisma.booking.create({ data, include: { payment: true } });
}

export async function updateBooking(id: number, data: Prisma.BookingUpdateArgs["data"]) {
  return prisma.booking.update({ where: { id }, data });
}

export async function deleteBooking(id: number) {
  return prisma.booking.delete({ where: { id } });
}
