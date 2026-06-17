/**
 * Frontend smoke test for the main React app.
 * Day 27 concepts demonstrated: CI verifies the frontend can render and call
 * mocked backend endpoints before Vercel receives the deployed build.
 */
import { render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import App from "./App.jsx";

const emptyNotesResponse = {
  data: [],
  pagination: {
    page: 1,
    pageSize: 6,
    total: 0,
    totalPages: 1
  }
};

function createJsonResponse(body) {
  return {
    ok: true,
    status: 200,
    json: async () => body
  };
}

describe("App", () => {
  beforeEach(() => {
    // CONCEPT: Automated frontend test - mock fetch instead of needing the real backend.
    globalThis.fetch = vi.fn((url) => {
      if (url.includes("/users")) {
        return Promise.resolve(createJsonResponse([]));
      }

      if (url.includes("/categories")) {
        return Promise.resolve(createJsonResponse([]));
      }

      return Promise.resolve(createJsonResponse(emptyNotesResponse));
    });
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("renders the Day 27 notes app title", async () => {
    render(<App />);

    expect(await screen.findByRole("heading", { name: /deployed full-stack notes app/i })).toBeInTheDocument();
  });
});
