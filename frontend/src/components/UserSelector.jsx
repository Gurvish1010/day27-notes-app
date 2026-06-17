/**
 * Lets the learner choose which user owns a note.
 * Demonstrates the user-note relationship: each note sent to the API includes
 * a userId that connects it to one User row.
 */
export function UserSelector({ users, value, onChange, includeAll = false }) {
  return (
    <label className="field">
      <span>User</span>
      <select value={value} onChange={(event) => onChange(event.target.value)}>
        {includeAll && <option value="">All users</option>}
        {users.map((user) => (
          <option key={user.id} value={user.id}>
            {user.name}
          </option>
        ))}
      </select>
    </label>
  );
}
