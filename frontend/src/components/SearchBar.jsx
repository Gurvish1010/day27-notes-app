/**
 * Search input for filtering notes.
 * Demonstrates React controlled inputs and the backend search concept: the
 * typed value becomes a query param for GET /api/notes.
 */
export function SearchBar({ value, onChange }) {
  return (
    <label className="field">
      <span>Search notes</span>
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search title or content"
      />
    </label>
  );
}
