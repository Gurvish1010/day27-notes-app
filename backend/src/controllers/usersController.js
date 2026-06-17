/**
 * Express controller for user lookup.
 * Demonstrates the user-note ownership concept by exposing users to the
 * frontend before a note is created.
 */
import * as usersService from "../services/usersService.js";

export async function listUsers(request, response, next) {
  try {
    const users = await usersService.getUsers();
    response.json(users);
  } catch (error) {
    next(error);
  }
}
