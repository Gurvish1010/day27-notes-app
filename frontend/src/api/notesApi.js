/**
 * API helper functions for the React app.
 * Day 27 concepts demonstrated: Vercel environment variables and the frontend
 * to backend connection used after both apps are deployed.
 */
// CONCEPT: Environment variables in production - Vercel provides VITE_API_URL.
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000/api";

async function request(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    headers: {
      "Content-Type": "application/json"
    },
    ...options
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: "Request failed" }));
    throw new Error(error.message);
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
}

export function fetchUsers() {
  return request("/users");
}

export function fetchCategories() {
  return request("/categories");
}

export function fetchNotes({ page, pageSize, search, userId, categoryId }) {
  // CONCEPT: Pagination and search - query params tell the API what slice to return.
  const params = new URLSearchParams({
    page,
    pageSize,
    search,
    userId,
    categoryId
  });

  return request(`/notes?${params.toString()}`);
}

export function createNote(note) {
  return request("/notes", {
    method: "POST",
    body: JSON.stringify(note)
  });
}

export function updateNote(id, note) {
  return request(`/notes/${id}`, {
    method: "PUT",
    body: JSON.stringify(note)
  });
}

export function deleteNote(id) {
  return request(`/notes/${id}`, {
    method: "DELETE"
  });
}
