import { PrismaClient } from "@prisma/client";

// Accept common Vercel/Neon/Supabase variable names so the app can work
// without manually duplicating a connection string into DATABASE_URL.
if (!process.env.DATABASE_URL) {
  process.env.DATABASE_URL =
    process.env.POSTGRES_PRISMA_URL ||
    process.env.POSTGRES_URL ||
    process.env.POSTGRES_URL_NON_POOLING ||
    process.env.DATABASE_PRISMA_URL ||
    "";
}

const g = globalThis as unknown as { prisma?: PrismaClient };
export const db = g.prisma ?? new PrismaClient();
if (process.env.NODE_ENV !== "production") g.prisma = db;
