import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

type PrismaSingleton = ReturnType<typeof getPrismaClientInstance>;

declare global {
  var prisma: PrismaSingleton | undefined;
}

function getPrismaClientInstance() {
  const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! });
  return new PrismaClient({ adapter });
}

export const prisma = global.prisma ?? getPrismaClientInstance();

if (process.env.NODE_ENV !== "production") {
  global.prisma = prisma;
}
