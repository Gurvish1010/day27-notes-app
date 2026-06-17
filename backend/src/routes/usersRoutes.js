/**
 * Defines user API URLs.
 * Demonstrates small route modules: this file only knows about user endpoints.
 */
import { Router } from "express";
import { listUsers } from "../controllers/usersController.js";

export const usersRouter = Router();

usersRouter.get("/", listUsers);
