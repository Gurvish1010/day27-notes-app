/**
 * Creates and exports one Prisma Client instance for the backend.
 * Demonstrates today's Prisma ORM concept: API code uses this client instead
 * of manually writing SQL or reading from a JSON file.
 */
import { PrismaClient } from "@prisma/client";

// CONCEPT: Prisma Client - generated database client for User, Note, and Category.
export const prisma = new PrismaClient();
