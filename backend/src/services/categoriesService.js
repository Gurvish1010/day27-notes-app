/**
 * Contains database operations for categories.
 * Demonstrates today's many-to-many relationship: notes can connect to many
 * category rows through the NoteCategory join table.
 */
import { prisma } from "../lib/prisma.js";

export async function getCategories() {
  // CONCEPT: Prisma Client - findMany reads rows from the Category table.
  return prisma.category.findMany({
    orderBy: {
      name: "asc"
    }
  });
}
