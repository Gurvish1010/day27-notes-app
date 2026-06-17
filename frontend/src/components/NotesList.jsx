/**
 * Renders the collection of note cards.
 * Demonstrates single responsibility: this component only decides how to show
 * loading, empty state, or a list of notes.
 */
import { NoteCard } from "./NoteCard.jsx";

export function NotesList({ notes, isLoading, onEdit, onDelete }) {
  if (isLoading) {
    return <p className="muted">Loading notes from PostgreSQL...</p>;
  }

  if (notes.length === 0) {
    return <p className="muted">No notes found.</p>;
  }

  return (
    <section className="notes-grid">
      {notes.map((note) => (
        <NoteCard key={note.id} note={note} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </section>
  );
}
