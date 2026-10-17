import prisma from "../prisma";

/**
 * Booking helpers
 */

export async function listBookings({ take, skip, where, orderBy }: { take?: number; skip?: number; where?: any; orderBy?: any } = {}) {
  return prisma.booking.findMany({ take, skip, where, orderBy, include: { user: true, experience: true, payment: true } });
}

export async function getBookingById(id: number) {
  return prisma.booking.findUnique({ where: { id }, include: { user: true, experience: true, payment: true } });
}

export async function createBooking(data: any) {
  return prisma.booking.create({ data, include: { payment: true } });
}

export async function updateBooking(id: number, data: any) {
  return prisma.booking.update({ where: { id }, data });
}

export async function deleteBooking(id: number) {
  return prisma.booking.delete({ where: { id } });
}
