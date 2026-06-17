/**
 * Form for creating and editing notes.
 * Demonstrates React form state and today's backend concepts: user ownership
 * and category IDs are submitted to Express, then saved by Prisma.
 */
import { useEffect, useState } from "react";
import { CategoryFilter } from "./CategoryFilter.jsx";
import { UserSelector } from "./UserSelector.jsx";

const emptyForm = {
  title: "",
  content: "",
  isPinned: false,
  userId: "",
  categoryIds: []
};

export function NoteForm({ users, categories, editingNote, onSubmit, onCancel, categoryFilter, onCategoryFilterChange }) {
  // CONCEPT: useState - manages note form values before sending them to the API.
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (editingNote) {
      setForm({
        title: editingNote.title,
        content: editingNote.content,
        isPinned: editingNote.isPinned,
        userId: editingNote.userId,
        categoryIds: editingNote.categories.map((category) => category.id)
      });
      return;
    }

    setForm({ ...emptyForm, userId: users[0]?.id || "" });
  }, [editingNote, users]);

  function updateField(field, value) {
    setForm((current) => ({
      ...current,
      [field]: value
    }));
  }

  function toggleCategory(categoryId) {
    setForm((current) => {
      const hasCategory = current.categoryIds.includes(categoryId);

      return {
        ...current,
        categoryIds: hasCategory
          ? current.categoryIds.filter((id) => id !== categoryId)
          : [...current.categoryIds, categoryId]
      };
    });
  }

  function handleSubmit(event) {
    event.preventDefault();
    onSubmit(form);
  }

  return (
    <form className="note-form" onSubmit={handleSubmit}>
      <div className="form-header">
        <h2>{editingNote ? "Edit note" : "Create note"}</h2>
        {editingNote && (
          <button className="secondary-button" type="button" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>

      <UserSelector users={users} value={form.userId} onChange={(value) => updateField("userId", value)} />

      <label className="field">
        <span>Title</span>
        <input
          value={form.title}
          onChange={(event) => updateField("title", event.target.value)}
          placeholder="Example: Prisma relations"
        />
      </label>

      <label className="field">
        <span>Content</span>
        <textarea
          value={form.content}
          onChange={(event) => updateField("content", event.target.value)}
          placeholder="Write the note content here"
          rows="5"
        />
      </label>

      <label className="checkbox-row pinned-row">
        <input
          checked={form.isPinned}
          onChange={(event) => updateField("isPinned", event.target.checked)}
          type="checkbox"
        />
        <span>Pin this note</span>
      </label>

      <CategoryFilter
        categories={categories}
        selectedIds={form.categoryIds}
        onToggle={toggleCategory}
        filterValue={categoryFilter}
        onFilterChange={onCategoryFilterChange}
      />

      <button className="primary-button" type="submit">
        {editingNote ? "Save changes" : "Add note"}
      </button>
    </form>
  );
}
