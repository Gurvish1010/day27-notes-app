/**
 * Seeds the database with beginner-friendly sample users, categories, and notes.
 * Day 27 concepts demonstrated: repeatable database setup for local machines,
 * review apps, and production Postgres providers like Supabase or Neon.
 * The script only inserts starter data when the database is empty, so it is
 * safe to run during a Render deploy.
 */
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const existingUsers = await prisma.user.count();

  if (existingUsers > 0) {
    console.log("Seed skipped. Database already has users.");
    return;
  }

  // CONCEPT: CRUD with Prisma - createMany inserts multiple rows in one query.
  await prisma.category.createMany({
    data: [
      { name: "React", color: "#2563eb" },
      { name: "Backend", color: "#16a34a" },
      { name: "Database", color: "#9333ea" },
      { name: "Personal", color: "#f97316" }
    ]
  });

  const categories = await prisma.category.findMany();
  const byName = Object.fromEntries(categories.map((category) => [category.name, category]));

  // CONCEPT: One-to-many relation - each created note connects to its owner.
  const gurvish = await prisma.user.create({
    data: {
      name: "Gurvish",
      email: "gurvish@example.com",
      notes: {
        create: [
          {
            title: "Connect React to Express",
            content: "The frontend sends fetch requests to the backend API.",
            isPinned: true,
            categories: {
              create: [
                { categoryId: byName.React.id },
                { categoryId: byName.Backend.id }
              ]
            }
          },
          {
            title: "Prisma migration notes",
            content: "A migration turns schema.prisma into real PostgreSQL tables.",
            categories: {
              create: [
                { categoryId: byName.Database.id },
                { categoryId: byName.Backend.id }
              ]
            }
          },
          {
            title: "Pagination reminder",
            content: "Use page and pageSize query params so the API returns small chunks.",
            categories: {
              create: [{ categoryId: byName.Backend.id }]
            }
          }
        ]
      }
    }
  });

  await prisma.user.create({
    data: {
      name: "Demo User",
      email: "demo@example.com",
      notes: {
        create: [
          {
            title: "Grocery list",
            content: "Milk, bread, fruit, and coffee.",
            categories: {
              create: [{ categoryId: byName.Personal.id }]
            }
          },
          {
            title: "Learn joins",
            content: "NoteCategory connects one note to many categories.",
            isPinned: true,
            categories: {
              create: [
                { categoryId: byName.Database.id },
                { categoryId: byName.React.id }
              ]
            }
          }
        ]
      }
    }
  });

  console.log(`Seed complete. Main user id: ${gurvish.id}`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
