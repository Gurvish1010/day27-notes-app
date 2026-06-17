/**
 * Express controller functions for note API requests.
 * Demonstrates clean backend responsibility: controllers read HTTP input and
 * delegate database work to services.
 */
import * as notesService from "../services/notesService.js";

export async function listNotes(request, response, next) {
  try {
    const result = await notesService.getNotes(request.query);
    response.json(result);
  } catch (error) {
    next(error);
  }
}

export async function createNote(request, response, next) {
  try {
    const note = await notesService.createNote(request.body);
    response.status(201).json(note);
  } catch (error) {
    next(error);
  }
}

export async function updateNote(request, response, next) {
  try {
    const note = await notesService.updateNote(request.params.id, request.body);
    response.json(note);
  } catch (error) {
    next(error);
  }
}

export async function deleteNote(request, response, next) {
  try {
    await notesService.deleteNote(request.params.id);
    response.status(204).send();
  } catch (error) {
    next(error);
  }
}
