/**
 * Central Express error handler for all API routes.
 * Day 27 concepts demonstrated: CI linting catches unused variables, and this
 * middleware keeps API errors consistent for deployed frontend calls.
 */
export function errorHandler(error, request, response, _next) {
  const statusCode = error.statusCode || 500;

  response.status(statusCode).json({
    message: error.message || "Something went wrong"
  });
}
