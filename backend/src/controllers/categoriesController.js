/**
 * Express controller for category lookup.
 * Demonstrates the category-note relationship by exposing reusable categories
 * that the frontend can attach to notes.
 */
import * as categoriesService from "../services/categoriesService.js";

export async function listCategories(request, response, next) {
  try {
    const categories = await categoriesService.getCategories();
    response.json(categories);
  } catch (error) {
    next(error);
  }
}
