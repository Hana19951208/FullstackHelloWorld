import { PrismaClient } from "@prisma/client";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";

const globalForPrisma = global as unknown as { prisma: PrismaClient };

// Prisma 7 的 MariaDB Adapter 构造函数接收连接字符串或连接配置，它会在内部创建连接池
const adapter = new PrismaMariaDb(process.env.DATABASE_URL!);

export const prisma =
    globalForPrisma.prisma ||
    new PrismaClient({
        adapter,
        log: ["query", "info"],
    });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
