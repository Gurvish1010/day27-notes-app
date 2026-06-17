/**
 * Displays one note and its actions.
 * Demonstrates single responsibility: this component only renders one saved
 * note, including its owner and many-to-many category labels.
 */
export function NoteCard({ note, onEdit, onDelete }) {
  return (
    <article className="note-card">
      <div className="note-card-header">
        <h3>{note.title}</h3>
        {note.isPinned && <span className="pin-badge">Pinned</span>}
      </div>

      <p>{note.content}</p>

      <div className="meta-row">
        <span>Owner: {note.user.name}</span>
        <span>{new Date(note.createdAt).toLocaleDateString()}</span>
      </div>

      <div className="tag-row">
        {note.categories.map((category) => (
          <span key={category.id} className="tag" style={{ borderColor: category.color }}>
            {category.name}
          </span>
        ))}
      </div>

      <div className="action-row">
        <button className="secondary-button" type="button" onClick={() => onEdit(note)}>
          Edit
        </button>
        <button className="danger-button" type="button" onClick={() => onDelete(note.id)}>
          Delete
        </button>
      </div>
    </article>
  );
}
