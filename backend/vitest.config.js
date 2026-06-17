/**
 * Vitest config for backend tests.
 * Day 27 concepts demonstrated: GitHub Actions runs the API smoke tests in a
 * predictable single-thread mode before deployment.
 */
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    pool: "threads",
    poolOptions: {
      threads: {
        singleThread: true
      }
    }
  }
});
