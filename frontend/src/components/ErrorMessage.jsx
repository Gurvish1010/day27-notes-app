/**
 * Displays API or validation errors.
 * Demonstrates single responsibility: this component only renders an error box.
 */
export function ErrorMessage({ message }) {
  if (!message) {
    return null;
  }

  return <p className="error-message">{message}</p>;
}
