# TestPelionv100

> Production-ready **Next.js 14 + TypeScript** application built on **Clean Architecture** principles.

---

## Table of Contents

1. [Overview](#overview)
2. [Tech Stack](#tech-stack)
3. [Getting Started](#getting-started)
4. [Project Structure](#project-structure)
5. [Clean Architecture Layers](#clean-architecture-layers)
6. [REST API](#rest-api)
7. [Testing](#testing)
8. [Linting & Formatting](#linting--formatting)
9. [Environment Variables](#environment-variables)
10. [Contributing](#contributing)

---

## Overview

**TestPelionv100** is a scaffolded, production-ready starter that enforces Clean Architecture from day one. Every source file belongs to exactly one layer, and the dependency rule is always inward:

```
interfaces → application → domain
infrastructure → application → domain
```

Domain code never knows a database exists. Use cases never import HTTP types. Infrastructure never contains business logic.

---

## Tech Stack

| Concern          | Technology                        |
|------------------|-----------------------------------|
| Framework        | Next.js 14 (App Router)           |
| Language         | TypeScript 5 (strict mode)        |
| Linting          | ESLint + @typescript-eslint       |
| Formatting       | Prettier                          |
| Testing          | Jest + ts-jest                    |
| Styles           | CSS Modules                       |

---

## Getting Started

### Prerequisites

- Node.js ≥ 18.17
- npm ≥ 9 (or pnpm / yarn)

### Installation

```bash
# 1. Clone the repository
git clone <repo-url>
cd TestPelionv100

# 2. Install dependencies
npm install

# 3. Copy environment variables
cp .env.example .env.local

# 4. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

| Command               | Description                              |
|-----------------------|------------------------------------------|
| `npm run dev`         | Start Next.js dev server (hot reload)    |
| `npm run build`       | Create a production build                |
| `npm run start`       | Serve the production build               |
| `npm run type-check`  | Run TypeScript compiler (no emit)        |
| `npm run lint`        | Lint all files with ESLint               |
| `npm run lint:fix`    | Auto-fix lint issues                     |
| `npm run format`      | Format all files with Prettier           |
| `npm run format:check`| Check formatting without writing         |
| `npm test`            | Run the Jest test suite                  |
| `npm run test:watch`  | Run Jest in watch mode                   |
| `npm run test:coverage` | Generate a coverage report             |

---

## Project Structure

```
TestPelionv100/
├── src/
│   ├── app/                          # Next.js App Router (pages + API routes)
│   │   ├── api/
│   │   │   └── users/
│   │   │       ├── route.ts          # GET /api/users, POST /api/users
│   │   │       └── [id]/
│   │   │           └── route.ts      # GET/PATCH/DELETE /api/users/:id
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── page.module.css
│   │   └── globals.css
│   │
│   ├── domain/                       # ← innermost layer
│   │   ├── entities/
│   │   │   └── User.ts
│   │   ├── value-objects/
│   │   │   ├── UniqueId.ts
│   │   │   ├── Email.ts
│   │   │   └── UserName.ts
│   │   ├── repositories/
│   │   │   └── IUserRepository.ts
│   │   ├── services/
│   │   │   └── UserUniquenessService.ts
│   │   └── exceptions/
│   │       ├── DomainException.ts
│   │       ├── ValidationException.ts
│   │       └── NotFoundException.ts
│   │
│   ├── application/
│   │   ├── use-cases/
│   │   │   ├── CreateUserUseCase.ts
│   │   │   ├── GetUserByIdUseCase.ts
│   │   │   ├── UpdateUserUseCase.ts
│   │   │   ├── DeleteUserUseCase.ts
│   │   │   └── ListActiveUsersUseCase.ts
│   │   ├── dtos/
│   │   │   ├── UserDTO.ts
│   │   │   ├── CreateUserDTO.ts
│   │   │   └── UpdateUserDTO.ts
│   │   ├── mappers/
│   │   │   └── UserMapper.ts
│   │   └── ports/
│   │       ├── IIdGenerator.ts
│   │       └── ILogger.ts
│   │
│   ├── infrastructure/
│   │   ├── repositories/
│   │   │   └── InMemoryUserRepository.ts
│   │   ├── logger/
│   │   │   └── ConsoleLogger.ts
│   │   ├── id-generator/
│   │   │   └── UUIDGenerator.ts
│   │   └── container/
│   │       └── container.ts          # Manual DI wiring
│   │
│   └── interfaces/
│       └── http/
│           └── helpers/
│               └── apiResponse.ts    # HTTP response helpers
│
├── CLAUDE.md
├── architecture.json
├── jest.config.ts
├── next.config.ts
├── tsconfig.json
├── .eslintrc.json
├── .prettierrc
├── .env.example
└── package.json
```

---

## Clean Architecture Layers

### 🔵 Domain (`src/domain/`)

The **innermost** layer. Contains the heart of the application:

- **Entities** — Objects with a unique identity and lifecycle (e.g., `User`). They protect their own invariants inside the constructor and mutation methods.
- **Value Objects** — Immutable objects whose equality is defined by their value, not their reference (e.g., `Email`, `UniqueId`, `UserName`).
- **Repository Interfaces** — Abstractions describing *what* the application can do with persistence, not *how* (e.g., `IUserRepository`).
- **Domain Services** — Logic that doesn't belong to a single entity (e.g., `UserUniquenessService`).
- **Domain Exceptions** — Typed errors for business rule violations.

**Imports allowed:** only other `domain/` files and language primitives.  
**Zero third-party dependencies.**

---

### 🟡 Application (`src/application/`)

Orchestrates domain objects to fulfil **use cases**:

- **Use Cases** — One class per operation, each with a single `execute(dto)` method (e.g., `CreateUserUseCase`).
- **DTOs** — Plain serialisable objects for input/output contracts (e.g., `CreateUserDTO`, `UserDTO`).
- **Mappers** — Convert domain entities ↔ DTOs (e.g., `UserMapper`).
- **Ports** — Interfaces for infrastructure concerns the application needs (e.g., `ILogger`, `IIdGenerator`).

**Imports allowed:** `domain/` and `application/`.  
**Never imports infrastructure or interfaces.**

---

### 🟠 Infrastructure (`src/infrastructure/`)

Implements interfaces defined by the inner layers. All I/O lives here:

- **Repository Implementations** — Fulfil `IUserRepository` using a concrete store (e.g., `InMemoryUserRepository`).
- **Logger** — `ConsoleLogger` implements `ILogger`.
- **ID Generator** — `UUIDGenerator` implements `IIdGenerator`.
- **DI Container** — `container.ts` wires everything together; the only file that instantiates infrastructure classes.

**Imports allowed:** `domain/`, `application/`, and third-party libraries.  
**Never imports `interfaces/`.**

---

### 🟢 Interfaces (`src/interfaces/`)

Thin entry points that translate external input into use case calls:

- **Route Handlers** — Next.js App Router handlers in `src/app/api/` (kept thin by delegating to helpers).
- **Response Helpers** — `apiResponse.ts` centralises status code decisions and error serialisation.

**Imports allowed:** `application/` (use cases, DTOs) and framework types.  
**Never imports `infrastructure/` or `domain/` directly.**

---

## REST API

Base URL: `http://localhost:3000`

| Method   | Endpoint          | Description            | Body                         |
|----------|-------------------|------------------------|------------------------------|
| `GET`    | `/api/users`      | List all active users  | —                            |
| `POST`   | `/api/users`      | Create a new user      | `{ "name": "", "email": "" }`|
| `GET`    | `/api/users/:id`  | Get user by ID         | —                            |
| `PATCH`  | `/api/users/:id`  | Update name / email    | `{ "name"?: "", "email"?: "" }` |
| `DELETE` | `/api/users/:id`  | Delete a user          | —                            |

### Example: Create a user

```bash
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name": "Alice Smith", "email": "alice@example.com"}'
```

```json
{
  "success": true,
  "data": {
    "id": "f47ac10b-58cc-4372-a567-0e02b2c3d479",
    "name": "Alice Smith",
    "email": "alice@example.com",
    "isActive": true,
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

---

## Testing

```bash
# Run all tests
npm test

# Watch mode
npm run test:watch

# Coverage report (outputs to ./coverage/)
npm run test:coverage
```

Tests are co-located under `__tests__/` directories within each layer:

- `src/domain/__tests__/` — Unit tests for entities and value objects (zero infra dependencies)
- `src/application/__tests__/` — Use case tests using the in-memory repository
- `src/infrastructure/__tests__/` — Repository implementation tests

---

## Linting & Formatting

```bash
# Lint
npm run lint
npm run lint:fix

# Format
npm run format
npm run format:check

# Type check only (no emit)
npm run type-check
```

ESLint is configured with `import/no-restricted-paths` rules that **enforce the dependency rule at the linter level** — it will error if you try to import infrastructure into application, or domain into interfaces, etc.

---

## Environment Variables

Copy `.env.example` to `.env.local` and fill in real values:

```bash
cp .env.example .env.local
```

| Variable                  | Description                             |
|---------------------------|-----------------------------------------|
| `NODE_ENV`                | `development` / `production` / `test`   |
| `NEXT_PUBLIC_APP_NAME`    | Displayed app name                      |
| `NEXT_PUBLIC_APP_URL`     | Public URL of the deployed app          |

---

## Contributing

1. Branch from `main` — `git checkout -b feat/your-feature`
2. Follow the layer rules described above — every file belongs to exactly one layer
3. Add tests for any new use case, entity, or value object
4. Run `npm run type-check && npm run lint && npm test` before opening a PR
5. Keep controllers thin — if a handler exceeds ~20 lines, extract a use case

---

> **Architecture contract:** See [`CLAUDE.md`](./CLAUDE.md) and [`architecture.json`](./architecture.json) for the machine-readable layer rules enforced by this project.
