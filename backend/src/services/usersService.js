/**
 * Contains database operations for users.
 * Demonstrates today's one-to-many relationship: users are loaded so the
 * frontend can choose which owner a note belongs to.
 */
import { prisma } from "../lib/prisma.js";

export async function getUsers() {
  // CONCEPT: Prisma Client - findMany reads rows from the User table.
  return prisma.user.findMany({
    orderBy: {
      name: "asc"
    }
  });
}
