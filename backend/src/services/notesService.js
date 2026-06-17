/**
 * Contains all database operations for notes.
 * Demonstrates today's concepts: Prisma CRUD, one-to-many user ownership,
 * many-to-many categories, search, and offset pagination.
 */
import { prisma } from "../lib/prisma.js";
import { AppError } from "../utils/AppError.js";

const noteInclude = {
  user: true,
  categories: {
    include: {
      category: true
    }
  }
};

function formatNote(note) {
  return {
    ...note,
    categories: note.categories.map((item) => item.category)
  };
}

function buildWhere({ search, userId, categoryId }) {
  const where = {};

  if (userId) {
    // CONCEPT: One-to-many relation - filter notes by their owner.
    where.userId = userId;
  }

  if (search) {
    // CONCEPT: Search - Prisma builds SQL that checks title and content.
    where.OR = [
      { title: { contains: search, mode: "insensitive" } },
      { content: { contains: search, mode: "insensitive" } }
    ];
  }

  if (categoryId) {
    // CONCEPT: Many-to-many relation - filter through the join table.
    where.categories = {
      some: {
        categoryId
      }
    };
  }

  return where;
}

export async function getNotes({ page = 1, pageSize = 6, search = "", userId = "", categoryId = "" }) {
  const safePage = Math.max(Number(page) || 1, 1);
  const safePageSize = Math.min(Math.max(Number(pageSize) || 6, 1), 20);
  const skip = (safePage - 1) * safePageSize;
  const where = buildWhere({ search, userId, categoryId });

  // CONCEPT: Pagination - findMany uses skip/take for offset pagination.
  const [notes, total] = await Promise.all([
    prisma.note.findMany({
      where,
      include: noteInclude,
      orderBy: [{ isPinned: "desc" }, { createdAt: "desc" }],
      skip,
      take: safePageSize
    }),
    prisma.note.count({ where })
  ]);

  return {
    data: notes.map(formatNote),
    pagination: {
      page: safePage,
      pageSize: safePageSize,
      total,
      totalPages: Math.max(Math.ceil(total / safePageSize), 1)
    }
  };
}

export async function createNote({ title, content, isPinned = false, userId, categoryIds }) {
  await ensureUserExists(userId);
  await ensureCategoriesExist(categoryIds);

  // CONCEPT: Prisma CRUD - create inserts one Note row plus join rows.
  const note = await prisma.note.create({
    data: {
      title: title.trim(),
      content: content.trim(),
      isPinned: Boolean(isPinned),
      userId,
      categories: {
        create: categoryIds.map((categoryId) => ({ categoryId }))
      }
    },
    include: noteInclude
  });

  return formatNote(note);
}

export async function updateNote(id, { title, content, isPinned = false, userId, categoryIds }) {
  await ensureNoteExists(id);
  await ensureUserExists(userId);
  await ensureCategoriesExist(categoryIds);

  // CONCEPT: Many-to-many join table - reset category links during updates.
  const note = await prisma.$transaction(async (tx) => {
    await tx.noteCategory.deleteMany({ where: { noteId: id } });

    return tx.note.update({
      where: { id },
      data: {
        title: title.trim(),
        content: content.trim(),
        isPinned: Boolean(isPinned),
        userId,
        categories: {
          create: categoryIds.map((categoryId) => ({ categoryId }))
        }
      },
      include: noteInclude
    });
  });

  return formatNote(note);
}

export async function deleteNote(id) {
  await ensureNoteExists(id);

  // CONCEPT: Prisma CRUD - delete removes one Note; cascade removes join rows.
  await prisma.note.delete({
    where: { id }
  });
}

async function ensureNoteExists(id) {
  const note = await prisma.note.findUnique({ where: { id } });

  if (!note) {
    throw new AppError("Note not found.", 404);
  }
}

async function ensureUserExists(userId) {
  const user = await prisma.user.findUnique({ where: { id: userId } });

  if (!user) {
    throw new AppError("User not found.", 404);
  }
}

async function ensureCategoriesExist(categoryIds) {
  if (categoryIds.length === 0) {
    return;
  }

  const count = await prisma.category.count({
    where: {
      id: {
        in: categoryIds
      }
    }
  });

  if (count !== categoryIds.length) {
    throw new AppError("One or more categories do not exist.", 400);
  }
}
