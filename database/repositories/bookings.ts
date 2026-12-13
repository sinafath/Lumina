import "server-only";
import prisma from "../prisma/prisma";
import type { Prisma } from "@/database/generated/prisma/client";

export async function listBookings({ take, skip, where, orderBy }: 
  { take?: number; skip?: number; where?: 
    Prisma.BookingWhereInput; orderBy?: 
    Prisma.BookingOrderByWithRelationInput }) {
  return prisma.booking.findMany({ take, skip, where, orderBy});
}

export async function getBookingById(id: number) {
  return prisma.booking.findUnique({ where: { id }});
}

export async function createBooking(data: Prisma.BookingCreateArgs["data"]) {
  return prisma.booking.create({ data });
}

export async function updateBooking(id: number,
   data: Prisma.BookingUpdateArgs["data"]) {
  return prisma.booking.update({ where: { id }, data });
}

export async function deleteBooking(id: number) {
  return prisma.booking.delete({ where: { id } });
}
