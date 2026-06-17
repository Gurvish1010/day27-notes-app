/**
 * Validates request bodies for creating and updating notes.
 * Demonstrates data validation before Prisma writes to the database.
 */
import { AppError } from "../utils/AppError.js";

export function validateNote(request, response, next) {
  const { title, content, userId, categoryIds } = request.body;

  if (!title || title.trim().length < 2) {
    throw new AppError("Title must be at least 2 characters long.", 400);
  }

  if (!content || content.trim().length < 2) {
    throw new AppError("Content must be at least 2 characters long.", 400);
  }

  if (!userId) {
    throw new AppError("A note must belong to a user.", 400);
  }

  // CONCEPT: Data validation - categoryIds must be an array for many-to-many links.
  if (!Array.isArray(categoryIds)) {
    throw new AppError("categoryIds must be an array.", 400);
  }

  next();
}
