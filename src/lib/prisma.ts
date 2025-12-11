import { PrismaClient } from "@prisma/client";

type PrismaSingleton = ReturnType<typeof getPrismaClientInstance>;

declare global {
  var prisma: PrismaSingleton | undefined;
}

function getPrismaClientInstance() {
  return new PrismaClient();
}

export const prisma = global.prisma ?? getPrismaClientInstance();

if (process.env.NODE_ENV !== "production") {
  global.prisma = prisma;
}
