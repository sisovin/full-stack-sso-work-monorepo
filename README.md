# SSO Login Monorepo

## Monorepo Setup

1. Initialize Turborepo (`pnpm init` or `npm init`)
2. Configure `pnpm-workspace.yaml`/`turbo.json` for tasks
3. Set up root `tsconfig.json` and `package.json`
4. Add shared ESLint/Prettier configs (`packages/config/`)

## Backend (NestJS, apps/backend)

### Core Setup

1. Initialize NestJS (`nest new backend`)
2. Install dependencies: Prisma, Argon2, Passport, JWT
3. Configure `.env` (DB, JWT, OAuth2 secrets)

### Database & Auth

1. Define Prisma schema (`schema.prisma`) with RBAC models
2. Run `npx prisma migrate dev` to create tables
3. Implement `AuthService` (login, validateUser, OAuth2 handlers)
4. Create JWT strategy (`jwt.strategy.ts`)
5. Set up Google OAuth2 strategy (`google.strategy.ts`)

### RBAC & Guards

1. Implement `RolesGuard` (checks user permissions)
2. Create `JwtGuard` (protects routes)
3. Add role-based decorators (e.g., `@Roles('ADMIN')`)

### API Endpoints

1. `auth.controller.ts` (login, logout, OAuth2 callbacks)
2. `user.controller.ts` (user CRUD, role assignments)

## Frontend (Next.js, apps/frontend)

### Core Setup

1. Initialize Next.js (`npx create-next-app`)
2. Install shadcn/ui (`npx shadcn-ui@latest init`)
3. Configure Axios (`lib/api.ts`)

### Auth Flow

1. Create login page (`app/(auth)/login/page.tsx`)
2. Build `LoginForm` (credentials) and `GoogleButton` (OAuth2)
3. Handle JWT storage (localStorage/cookies)
4. Implement OAuth2 callback (`app/(auth)/callback/page.tsx`)

### Protected Routes

1. Add auth context/provider (`lib/auth.ts`)
2. Create dashboard layout (`app/dashboard/layout.tsx`)
3. Implement RBAC checks (`app/dashboard/admin/page.tsx`)

### UI Components

1. Add shadcn components (`Button`, `Input`, etc.)
2. Style auth forms with Tailwind

## Shared Packages

### Types

1. Define shared types (`packages/types/auth.ts`, `rbac.ts`)
2. Export via `packages/types/index.ts`

### Utils

1. Add Argon2 helpers (`packages/utils/crypto.ts`)
2. Implement JWT utils (`packages/utils/jwt.ts`)

## Deployment Prep

1. Dockerize backend (NestJS + PostgreSQL)
2. Configure Next.js static export (if needed)
3. Update `README.md` with setup/deployment steps

## Testing

### Backend

1. Unit tests for `AuthService` and guards
2. E2E tests for API endpoints (Jest + Supertest)

### Frontend

1. Component tests (Vitest + React Testing Library)
2. Auth flow integration tests

## Extras (Optional)

1. Implement refresh tokens
2. Set up logging (Winston/Pino)
