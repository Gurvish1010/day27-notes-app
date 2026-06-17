/**
 * Category filter and category checkbox list.
 * Demonstrates the category-note many-to-many relationship by letting one note
 * connect to zero, one, or many categories.
 */
export function CategoryFilter({ categories, selectedIds, onToggle, filterValue, onFilterChange }) {
  return (
    <section className="category-panel">
      <label className="field">
        <span>Filter category</span>
        <select value={filterValue} onChange={(event) => onFilterChange(event.target.value)}>
          <option value="">All categories</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
      </label>

      <div className="checkbox-grid">
        {categories.map((category) => (
          <label key={category.id} className="checkbox-row">
            <input
              checked={selectedIds.includes(category.id)}
              onChange={() => onToggle(category.id)}
              type="checkbox"
            />
            <span className="category-dot" style={{ backgroundColor: category.color }} />
            <span>{category.name}</span>
          </label>
        ))}
      </div>
    </section>
  );
}
