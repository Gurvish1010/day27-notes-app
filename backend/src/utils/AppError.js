/**
 * Small custom error class used by controllers and services.
 * Demonstrates clean backend responsibility: predictable operational errors
 * carry an HTTP status code for the error middleware.
 */
export class AppError extends Error {
  constructor(message, statusCode = 400) {
    super(message);
    this.statusCode = statusCode;
  }
}
