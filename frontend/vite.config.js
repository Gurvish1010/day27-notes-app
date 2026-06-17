/**
 * Vite configuration for the React frontend.
 * Day 27 concepts demonstrated: Vercel builds the Vite app into static files,
 * while local development serves React on port 5173.
 */
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173
  }
});
