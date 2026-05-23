import { PrismaClient } from "@prisma/client";

/**
 * 개발 환경에서 파일 저장할 때마다 서버가 재시작되는데,
 * 그때마다 PrismaClient를 새로 만들면 DB 연결이 수백 개 쌓임.
 * globalThis에 한 번만 저장해서 재사용.
 */
const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma = globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
