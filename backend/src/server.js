/**
 * Starts the Express backend server.
 * Day 27 concepts demonstrated: backend deployment entry point, environment
 * variables in production, and the command Render/Railway runs after deploy.
 */
import "dotenv/config";
import { app } from "./app.js";

// CONCEPT: Environment variables in production - hosts provide PORT automatically.
const port = process.env.PORT || 4000;

app.listen(port, () => {
  console.log(`Day 27 notes API running at http://localhost:${port}`);
});
