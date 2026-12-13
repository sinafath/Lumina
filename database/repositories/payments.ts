import "server-only";
import prisma from "../prisma/prisma";
import type { Prisma } from "@/database/generated/prisma/client";

export async function listPayments(args: Prisma.PaymentFindManyArgs = {}) {
  return prisma.payment.findMany(args);
}

export async function getPaymentById(id: number) {
  return prisma.payment.findUnique({ where: { id } });
}

export async function createPayment(data: Prisma.PaymentCreateArgs["data"]) {
  return prisma.payment.create({ data });
}

export async function updatePayment(id: number, data: Prisma.PaymentUpdateArgs["data"]) {
  return prisma.payment.update({ where: { id }, data });
}

export async function deletePayment(id: number) {
  return prisma.payment.delete({ where: { id } });
}
