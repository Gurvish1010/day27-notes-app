# Day 27 - Deploy the Full-Stack Notes App

This project is a simple full-stack notes app with a deploy-ready pipeline:

- React frontend in `frontend`
- Express backend in `backend`
- PostgreSQL database managed by Prisma
- GitHub Actions CI for lint, tests, and build
- Vercel config for frontend deployment
- Render/Railway config for backend deployment
- Supabase/Neon-ready production database setup

## Exact Setup Commands

```bash
cd "E:\React 30 Days\Day27"
npm install
npm run db:up
copy backend\.env.example backend\.env
copy frontend\.env.example frontend\.env
npm run db:migrate:dev
npm run db:seed
npm run dev
```

Open:

```text
Frontend: http://localhost:5173
Backend:  http://localhost:4000/api/health
```

Yes, you run both frontend and backend. They are in different folders because they are two different apps:

- `frontend`: React app shown in the browser.
- `backend`: Express API that talks to PostgreSQL.

The root command `npm run dev` starts both together with `concurrently`.

## Complete File Tree

```text
Day27/
  .github/
    workflows/
      ci.yml
  .gitignore
  docker-compose.yml
  eslint.config.js
  package.json
  README.md
  backend/
    .env.example
    package.json
    railway.toml
    render.yaml
    vitest.config.js
    prisma/
      schema.prisma
      seed.js
      migrations/
        202606160001_init/
          migration.sql
    src/
      app.js
      app.test.js
      server.js
      controllers/
        categoriesController.js
        notesController.js
        usersController.js
      lib/
        prisma.js
      middleware/
        errorHandler.js
        validateNote.js
      routes/
        categoriesRoutes.js
        notesRoutes.js
        usersRoutes.js
      services/
        categoriesService.js
        notesService.js
        usersService.js
      utils/
        AppError.js
  frontend/
    .env.example
    index.html
    package.json
    vercel.json
    vite.config.js
    vitest.config.js
    src/
      App.jsx
      App.test.jsx
      main.jsx
      setupTests.js
      api/
        notesApi.js
      components/
        CategoryFilter.jsx
        ErrorMessage.jsx
        NoteCard.jsx
        NoteForm.jsx
        NotesList.jsx
        PaginationControls.jsx
        SearchBar.jsx
        UserSelector.jsx
      styles/
        app.css
```

## Architecture

```mermaid
flowchart LR
  Developer["You push code to GitHub"] --> Actions["GitHub Actions CI"]
  Actions --> Lint["ESLint"]
  Actions --> Tests["Vitest + Supertest"]
  Actions --> Build["Vite production build"]
  GitHub["GitHub main branch"] --> Vercel["Vercel frontend"]
  GitHub --> BackendHost["Render or Railway backend"]
  Vercel -->|"VITE_API_URL"| BackendHost
  BackendHost -->|"DATABASE_URL"| Database["Supabase or Neon PostgreSQL"]
```

## What Was Installed

Root:

- `concurrently`: starts backend and frontend with one command.
- `eslint`, `@eslint/js`, `globals`: shared linting for CI.
- `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`: React-specific lint rules.

Backend:

- `express`: creates API routes such as `GET /api/notes`.
- `cors`: allows your deployed frontend URL to call the backend.
- `dotenv`: reads local `.env` values.
- `@prisma/client`: database client used in services.
- `prisma`: migration and database tooling.
- `supertest`: tests Express routes without opening a real browser.
- `vitest`: test runner used by GitHub Actions.
- `nodemon`: restarts the backend during local development.

Frontend:

- `react`, `react-dom`: UI.
- `vite`: local dev server and production build.
- `vitest`, `jsdom`, `@testing-library/react`, `@testing-library/jest-dom`: React tests for CI.

## How Frontend Connects To Backend

React never talks directly to PostgreSQL. The flow is:

```text
React component -> frontend/src/api/notesApi.js -> Express route -> controller -> service -> Prisma -> PostgreSQL
```

Example:

1. `App.jsx` calls `fetchNotes`.
2. `notesApi.js` sends `GET http://localhost:4000/api/notes`.
3. Express receives it in `notesRoutes.js`.
4. `notesController.js` reads the request.
5. `notesService.js` uses Prisma to query the database.
6. Express returns JSON to React.
7. React displays notes.

For deployed frontend builds, Vercel injects:

```text
VITE_API_URL=https://your-backend-service.onrender.com/api
```

That value replaces the local backend URL.

## How The Database Setup Works

Local development:

1. `docker-compose.yml` starts PostgreSQL on port `5432`.
2. `backend/.env` stores `DATABASE_URL`.
3. `schema.prisma` defines `User`, `Note`, `Category`, and `NoteCategory`.
4. `npm run db:migrate:dev` creates tables from the Prisma schema.
5. `npm run db:seed` inserts starter data.

Production:

1. Create a Supabase or Neon PostgreSQL project.
2. Copy its connection string.
3. Add the pooled string to Render/Railway as `DATABASE_URL`.
4. Add the direct string to Render/Railway as `DIRECT_URL`.
5. The backend deployment runs `npm run db:migrate:deploy`.
6. Your hosted Express API now talks to the hosted database.

## Manual Steps You Must Perform

### 1. Push To GitHub

```bash
git init
git add .
git commit -m "Day 27 deploy full-stack notes app"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/day27-notes-app.git
git push -u origin main
```

The `.gitignore` already keeps `node_modules`, builds, logs, and `.env` secrets out of GitHub.

### 2. Create A Pull Request

For practice:

```bash
git checkout -b feature/readme-test
git commit --allow-empty -m "Test CI workflow"
git push -u origin feature/readme-test
```

Open a PR on GitHub. GitHub Actions will run:

```bash
npm ci
npm run db:generate
npm run lint
npm run test
npm run build
```

### 3. Create The Production Database

Use Supabase or Neon.

Recommended beginner path:

1. Create a free Supabase project.
2. Go to Project Settings -> Database.
3. Copy the PostgreSQL connection string.
4. Replace the password placeholder with your real database password.
5. Keep it private; do not paste it into Git.

### 4. Deploy Backend To Render

1. Go to Render and create a new Web Service from your GitHub repo.
2. Set root directory to `backend`.
3. Build command:

```bash
npm install && npm run db:generate && npm run db:migrate:deploy && npm run db:seed
```

4. Start command:

```bash
npm start
```

5. Add environment variables:

```text
DATABASE_URL=your Supabase/Neon connection string
DIRECT_URL=your Supabase/Neon direct connection string
FRONTEND_URL=https://your-vercel-app.vercel.app
NODE_ENV=production
```

At first, you will not know the Vercel URL yet. Put `http://localhost:5173`, deploy, then come back and replace it after frontend deployment.

### 5. Deploy Frontend To Vercel

1. Import the same GitHub repo in Vercel.
2. Set root directory to `frontend`.
3. Framework preset: Vite.
4. Build command:

```bash
npm run build
```

5. Output directory:

```text
dist
```

6. Add environment variable:

```text
VITE_API_URL=https://your-render-or-railway-backend-url/api
```

### 6. Configure Production CORS

After Vercel gives you a frontend URL, go back to Render/Railway and set:

```text
FRONTEND_URL=https://your-vercel-app.vercel.app
```

Redeploy the backend. This allows your browser-based React app to call your backend safely.

### 7. Test The Full Pipeline

Make a small change, then:

```bash
git checkout -b feature/pipeline-check
git add .
git commit -m "Check Day 27 production pipeline"
git push -u origin feature/pipeline-check
```

Open a PR. Confirm GitHub Actions passes. Merge to `main`. Vercel and Render/Railway should auto-deploy from `main`.

## Production Seed Data

Render should run this build command so Supabase gets starter users, categories, and notes:

```bash
npm install && npm run db:generate && npm run db:migrate:deploy && npm run db:seed
```

The seed script checks whether users already exist. If the database has users, it exits without deleting or duplicating data.

## Live Demo Link

After deployment, replace these placeholders:

```text
Frontend live demo: https://your-vercel-app.vercel.app
Backend health URL:  https://your-render-or-railway-backend-url/api/health
GitHub repository:   https://github.com/YOUR_USERNAME/day27-notes-app
```

## Should You Reuse This Structure?

Yes. For future beginner full-stack projects, this is a strong reference structure:

- Keep React UI in `frontend/src/components`.
- Keep React API calls in `frontend/src/api`.
- Keep Express routes in `backend/src/routes`.
- Keep request/response logic in `backend/src/controllers`.
- Keep database logic in `backend/src/services`.
- Keep Prisma schema and migrations in `backend/prisma`.
- Keep environment examples in `.env.example`, never real `.env` files.
- Keep CI in `.github/workflows/ci.yml`.

You can reuse this structure for todo apps, habit trackers, expense trackers, dashboards, and CRUD admin tools.
