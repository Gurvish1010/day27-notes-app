/**
 * Defines category API URLs.
 * Demonstrates small route modules: this file only knows about category endpoints.
 */
import { Router } from "express";
import { listCategories } from "../controllers/categoriesController.js";

export const categoriesRouter = Router();

categoriesRouter.get("/", listCategories);
