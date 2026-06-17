/**
 * Backend smoke tests for the Express app.
 * Day 27 concepts demonstrated: CI runs automated tests before deployment.
 */
import request from "supertest";
import { describe, expect, it } from "vitest";
import { app } from "./app.js";

describe("GET /api/health", () => {
  it("returns an ok status for deploy health checks", async () => {
    const response = await request(app).get("/api/health");

    expect(response.status).toBe(200);
    expect(response.body).toEqual({
      app: "day27-notes-api",
      status: "ok"
    });
  });
});
