# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod, `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (ESM bundle)
- **Frontend**: React + Vite + TailwindCSS + Framer Motion

## Structure

```text
artifacts-monorepo/
├── artifacts/              # Deployable applications
│   ├── api-server/         # Express API server
│   └── skill-recommender/  # React + Vite frontend (Skill Recommendation System)
├── lib/                    # Shared libraries
│   ├── api-spec/           # OpenAPI spec + Orval codegen config
│   ├── api-client-react/   # Generated React Query hooks
│   ├── api-zod/            # Generated Zod schemas from OpenAPI
│   └── db/                 # Drizzle ORM schema + DB connection
├── scripts/                # Utility scripts (single workspace package)
├── pnpm-workspace.yaml     # pnpm workspace (artifacts/*, lib/*, lib/integrations/*, scripts)
├── tsconfig.base.json      # Shared TS options (composite, bundler resolution, es2022)
├── tsconfig.json           # Root TS project references
└── package.json             # Root package with hoisted devDeps
```

## Applications

### Skill Recommendation System (`artifacts/skill-recommender`)

A full-stack ML-powered skill recommendation web app developed by AFSAL K A.

**Features:**
- Login / Sign up authentication (session-based, stored in PostgreSQL)
- Home page with hero section, dataset stats, and developer credit "AFSAL K A"
- ML recommendation engine using TF-IDF vectorization + Cosine Similarity
- Top 3 recommendations with similarity scores, explanations, and matched profiles
- Beautiful dark mode UI with purple/blue gradients

**Pages:**
1. `/` — Home page (hero, stats, features, credit)
2. `/auth` — Login / Sign up form
3. `/recommend` — Protected recommendation form + results

**ML Logic** (`artifacts/api-server/src/lib/`):
- `dataset.ts` — 30 realistic professional profiles dataset
- `recommender.ts` — TF-IDF vectorizer + Cosine Similarity engine

**Auth:**
- Session-based (cookie) stored in `sessions` table
- Password hashing with SHA-256 + salt
- Users stored in `users` table

### `artifacts/api-server` (`@workspace/api-server`)

Express 5 API server.

**Routes:**
- `GET /api/healthz` — Health check
- `POST /api/auth/register` — Register new user
- `POST /api/auth/login` — Login
- `POST /api/auth/logout` — Logout
- `GET /api/auth/me` — Get current user
- `POST /api/recommendations` — Get top 3 skill recommendations
- `GET /api/recommendations/dataset-stats` — Get dataset statistics

### `lib/db` (`@workspace/db`)

Database layer using Drizzle ORM with PostgreSQL.

**Tables:**
- `users` — id, username, password_hash, created_at
- `sessions` — id, user_id, expires_at, created_at

## TypeScript & Composite Projects

Every package extends `tsconfig.base.json`. Root `tsconfig.json` lists lib packages as references.

## Root Scripts

- `pnpm run build` — runs `typecheck` first, then recursively runs `build` in all packages that define it
- `pnpm run typecheck` — runs `tsc --build --emitDeclarationOnly` using project references

## Development

- `pnpm --filter @workspace/api-server run dev` — run the API server
- `pnpm --filter @workspace/skill-recommender run dev` — run the frontend
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API client
- `pnpm --filter @workspace/db run push` — push DB schema changes
