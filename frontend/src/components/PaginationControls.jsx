/**
 * Buttons for moving through paginated notes.
 * Demonstrates the pagination concept: the frontend changes page number, and
 * the backend returns a different slice from PostgreSQL.
 */
export function PaginationControls({ pagination, onPageChange }) {
  const canGoBack = pagination.page > 1;
  const canGoNext = pagination.page < pagination.totalPages;

  return (
    <div className="pagination">
      <button
        className="secondary-button"
        disabled={!canGoBack}
        type="button"
        onClick={() => onPageChange(pagination.page - 1)}
      >
        Previous
      </button>
      <span>
        Page {pagination.page} of {pagination.totalPages} ({pagination.total} notes)
      </span>
      <button
        className="secondary-button"
        disabled={!canGoNext}
        type="button"
        onClick={() => onPageChange(pagination.page + 1)}
      >
        Next
      </button>
    </div>
  );
}
