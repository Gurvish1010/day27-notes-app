/**
 * Main React screen for the Day 27 deploy-ready notes app.
 * Day 27 concepts demonstrated: deployed React frontend calling a deployed
 * Express backend through an environment variable configured in Vercel.
 */
import { useCallback, useEffect, useState } from "react";
import {
  createNote,
  deleteNote,
  fetchCategories,
  fetchNotes,
  fetchUsers,
  updateNote
} from "./api/notesApi.js";
import { ErrorMessage } from "./components/ErrorMessage.jsx";
import { NoteForm } from "./components/NoteForm.jsx";
import { NotesList } from "./components/NotesList.jsx";
import { PaginationControls } from "./components/PaginationControls.jsx";
import { SearchBar } from "./components/SearchBar.jsx";
import { UserSelector } from "./components/UserSelector.jsx";

const pageSize = 6;

export default function App() {
  // CONCEPT: useState - stores API data and UI filters in React.
  const [notes, setNotes] = useState([]);
  const [users, setUsers] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedUserId, setSelectedUserId] = useState("");
  const [selectedCategoryId, setSelectedCategoryId] = useState("");
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({ page: 1, pageSize, total: 0, totalPages: 1 });
  const [editingNote, setEditingNote] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadLists() {
      try {
        // CONCEPT: Frontend/backend connection - fetch reads users/categories from Express.
        const [usersData, categoriesData] = await Promise.all([fetchUsers(), fetchCategories()]);
        setUsers(usersData);
        setCategories(categoriesData);
      } catch (apiError) {
        setError(apiError.message);
      }
    }

    loadLists();
  }, []);

  const loadNotes = useCallback(async () => {
    setIsLoading(true);
    setError("");

    try {
      const result = await fetchNotes({
        page,
        pageSize,
        search,
        userId: selectedUserId,
        categoryId: selectedCategoryId
      });
      setNotes(result.data);
      setPagination(result.pagination);
    } catch (apiError) {
      setError(apiError.message);
    } finally {
      setIsLoading(false);
    }
  }, [page, search, selectedUserId, selectedCategoryId]);

  useEffect(() => {
    loadNotes();
  }, [loadNotes]);

  async function handleSubmit(form) {
    setError("");

    try {
      if (editingNote) {
        await updateNote(editingNote.id, form);
        setEditingNote(null);
      } else {
        await createNote(form);
      }

      setPage(1);
      await loadNotes();
    } catch (apiError) {
      setError(apiError.message);
    }
  }

  async function handleDelete(id) {
    setError("");

    try {
      await deleteNote(id);
      await loadNotes();
    } catch (apiError) {
      setError(apiError.message);
    }
  }

  function handleSearchChange(value) {
    setSearch(value);
    setPage(1);
  }

  function handleUserFilterChange(value) {
    setSelectedUserId(value);
    setPage(1);
  }

  function handleCategoryFilterChange(value) {
    setSelectedCategoryId(value);
    setPage(1);
  }

  return (
    <main className="app-shell">
      <header className="app-header">
        <div>
          <p className="eyebrow">Day 27</p>
          <h1>Deployed Full-Stack Notes App</h1>
        </div>
      </header>

      <ErrorMessage message={error} />

      <section className="layout">
        <NoteForm
          users={users}
          categories={categories}
          editingNote={editingNote}
          onSubmit={handleSubmit}
          onCancel={() => setEditingNote(null)}
          categoryFilter={selectedCategoryId}
          onCategoryFilterChange={handleCategoryFilterChange}
        />

        <section className="notes-panel">
          <div className="filters">
            <SearchBar value={search} onChange={handleSearchChange} />
            <UserSelector
              users={users}
              value={selectedUserId}
              onChange={handleUserFilterChange}
              includeAll
            />
          </div>

          <NotesList notes={notes} isLoading={isLoading} onEdit={setEditingNote} onDelete={handleDelete} />
          <PaginationControls pagination={pagination} onPageChange={setPage} />
        </section>
      </section>
    </main>
  );
}
