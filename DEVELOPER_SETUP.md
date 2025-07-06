# 🛠️ Developer Setup Guide for SoloSuite

Welcome to the SoloSuite monorepo! This guide will help you get started with local development, explain the project structure, and highlight all necessary steps and dependencies.

---

## 📁 Project Structure

```
SoloSuite/
├── apps/
│   ├── backend/      # Fastify + Prisma backend API
│   └── frontend/     # React + Vite frontend app
├── packages/
│   ├── ui/           # Shared UI components (React, Tailwind)
│   └── utils/        # Shared utility functions (TypeScript)
├── pnpm-workspace.yaml
├── package.json      # Monorepo root scripts
└── ...
```

---

## 🚦 Prerequisites

- **Node.js** (v18+ recommended)
- **pnpm** (install via `npm i -g pnpm`)
- **Redis** (must be running locally on `localhost:6379`)
- **PostgreSQL** (cloud/local, see `.env`)

---

## ⚡ Quick Start

1. **Install dependencies (from root):**
   ```sh
   pnpm install
   ```

2. **Setup environment variables:**
   - Copy `.env` in `apps/backend/` and update values as needed (see example below).

3. **Start Redis server:**
   - Ensure Redis is running locally: `redis-server`

4. **Run backend (from root):**
   ```sh
   pnpm --filter backend dev
   ```
   - Runs Fastify API and background job worker (BullMQ)

5. **Run frontend (from root):**
   ```sh
   pnpm --filter frontend dev
   ```
   - Starts React app on Vite dev server

---

## 🗂️ Folder & File Overview

- **apps/backend/**
  - `src/` - Fastify app, routes, plugins, jobs
  - `prisma/` - Prisma schema for PostgreSQL
  - `.env` - Backend environment variables (see below)
  - Needs Redis running locally
- **apps/frontend/**
  - `src/` - React app source
  - `vite.config.ts` - Vite config (with alias for `@/`)
- **packages/ui/**
  - Shared React UI components (uses Tailwind)
- **packages/utils/**
  - Shared TypeScript utility functions

---

## 🧩 Environment Variables (Backend)

Create `apps/backend/.env` with:
```
DATABASE_URL=postgresql://<user>:<pass>@<host>/<db>?sslmode=require
JWT_SECRET=your_jwt_secret
RAZORPAY_KEY_ID=your_razorpay_key
RAZORPAY_KEY_SECRET=your_razorpay_secret
REDIS_URL=redis://localhost:6379
```

---

## 🏃 Common Commands

- **Install all deps:** `pnpm install`
- **Build all:** `pnpm build`
- **Run everything (backend & frontend):** `pnpm dev`
  - This will start both backend and frontend together using TurboRepo.
- **Run backend only:** `pnpm --filter backend dev`
- **Run frontend only:** `pnpm --filter frontend dev`
- **Prisma migrate:** `pnpm --filter backend prisma:migrate`

---

## 📝 Notes

- **Redis is required** for background jobs and follow-up email automation. Start it before running backend.
- **Shared packages** (`ui`, `utils`) are imported in both frontend and backend as needed.
- **TurboRepo** is used for monorepo task running.

---

## ❓ Troubleshooting

- If you see connection errors, check that Redis and PostgreSQL are running and `.env` is configured.
- For any issues, check logs in terminal or open an issue.

---

Happy coding! 🚀
