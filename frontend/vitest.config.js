/**
 * Vitest config for React tests.
 * Day 27 concepts demonstrated: CI uses a browser-like jsdom environment for
 * frontend tests before deployment.
 */
import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    pool: "threads",
    poolOptions: {
      threads: {
        singleThread: true
      }
    },
    setupFiles: "./src/setupTests.js"
  }
});
