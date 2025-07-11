# SoloSuite

[![License: ISC](https://img.shields.io/badge/License-ISC-blue.svg)](LICENSE)

SoloSuite is an all-in-one SaaS platform designed to automate and streamline admin tasks for freelancers. It brings together invoicing, payments, scheduling, follow-ups, proposals, contracts, and a basic CRM—so you can focus on your work, not your workflow.

---

## 🚀 What is SoloSuite?

SoloSuite solves the problem of context switching and manual admin work for freelancers by providing:
- **Invoicing & Payments** (with Stripe integration)
- **Scheduling & Calendar Integration**
- **Automated Follow-up Emails**
- **Proposals and Contract Templates**
- **Basic Client CRM**

See [Setup.md](./Setup.md) for a detailed overview of the product, its features, and how SoloSuite differentiates itself from competitors.

---

## 🏗️ Monorepo Structure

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

For a full breakdown of the project structure, see the [Developer Setup Guide](./DEVELOPER_SETUP.md#-project-structure).

---

## 🛠️ Getting Started

- **Prerequisites**: Node.js (v18+), pnpm, Redis, PostgreSQL
- **Quick Start**: Install dependencies, set up environment variables, start Redis, and run backend/frontend.

### 🚀 Development Commands

```bash
# Start all services (recommended)
pnpm dev:clean

# Or start normally
pnpm dev

# Kill stuck ports (if Ctrl+C doesn't work)
pnpm kill-ports
```

See the [Developer Setup Guide](./DEVELOPER_SETUP.md) for step-by-step instructions, environment variable setup, and troubleshooting tips.

---

## 📦 Packages & Technologies

- **Backend**: Fastify, Prisma, PostgreSQL, Redis, BullMQ
- **Frontend**: React, Vite, Tailwind CSS
- **Shared**: UI components and utilities (TypeScript)
- **Monorepo**: Managed with pnpm and TurboRepo

---

## 📚 Documentation

- [Setup.md](./Setup.md): Product vision, features, and competitive analysis
- [DEVELOPER_SETUP.md](./DEVELOPER_SETUP.md): Local development, environment, and commands

---

## 📝 Contributing

We welcome contributions! Please read the [Developer Setup Guide](./DEVELOPER_SETUP.md) before submitting issues or pull requests.

---

## 🏆 License

This project is licensed under the ISC License. See the [LICENSE](./LICENSE) file for details.

---

## 🙋 FAQ & Support

### 🔧 Common Development Issues

**Problem: Ports don't close after Ctrl+C**
```bash
# Solution 1: Use clean dev command
pnpm dev:clean

# Solution 2: Kill stuck ports manually
pnpm kill-ports

# Solution 3: Kill specific ports
npx kill-port 5000 5173
```

**Other Issues:**
- For troubleshooting, see the [Developer Setup Guide](./DEVELOPER_SETUP.md#-troubleshooting).
- For product questions, see [Setup.md](./Setup.md).
- For anything else, open an issue or contact the maintainer.

---

Happy freelancing! ✨
