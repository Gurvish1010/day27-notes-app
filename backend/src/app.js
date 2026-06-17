/**
 * Creates the Express app and attaches middleware/routes.
 * Day 27 concepts demonstrated: production CORS, deploy-safe health checks,
 * and a backend API that can be tested by GitHub Actions before deploy.
 */
import cors from "cors";
import express from "express";
import { categoriesRouter } from "./routes/categoriesRoutes.js";
import { notesRouter } from "./routes/notesRoutes.js";
import { usersRouter } from "./routes/usersRoutes.js";
import { errorHandler } from "./middleware/errorHandler.js";

export const app = express();

const allowedOrigins = [
  process.env.FRONTEND_URL || "http://localhost:5173",
  "http://127.0.0.1:5173"
];

// CONCEPT: CORS for production frontend URL - only trusted frontends can call the API.
app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
        return;
      }

      callback(new Error(`CORS blocked request from ${origin}`));
    }
  })
);

app.use(express.json());

app.get("/api/health", (request, response) => {
  // CONCEPT: CI/CD health check - tests and deploy platforms can verify the API boots.
  response.json({ app: "day27-notes-api", status: "ok" });
});

app.use("/api/notes", notesRouter);
app.use("/api/users", usersRouter);
app.use("/api/categories", categoriesRouter);

app.use(errorHandler);
