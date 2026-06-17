/**
 * Defines all note API URLs.
 * Demonstrates API route organization for CRUD, search query params, and
 * pagination query params.
 */
import { Router } from "express";
import { createNote, deleteNote, listNotes, updateNote } from "../controllers/notesController.js";
import { validateNote } from "../middleware/validateNote.js";

export const notesRouter = Router();

notesRouter.get("/", listNotes);
notesRouter.post("/", validateNote, createNote);
notesRouter.put("/:id", validateNote, updateNote);
notesRouter.delete("/:id", deleteNote);
