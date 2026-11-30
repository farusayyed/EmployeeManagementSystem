# Employee Management System

A beginner-friendly, full-stack Employee Management System built with React, Express, TypeScript, and PostgreSQL. It is designed for learning real-world project structure, REST APIs, database migrations, testing, and GitHub Actions CI/CD.

## Project overview

This monorepo contains:

- A React admin dashboard for viewing stats and managing employees
- An Express REST API for CRUD operations
- A PostgreSQL database with SQL migrations and seed data
- Vitest tests for frontend and backend
- A GitHub Actions workflow that runs lint, typecheck, tests, and production builds

## Technology stack

### Frontend (`client/`)

- React
- TypeScript
- Vite
- React Router
- Axios
- CSS
- Vitest + Testing Library

### Backend (`server/`)

- Node.js
- Express.js
- TypeScript
- PostgreSQL
- `pg` (node-postgres)
- Vitest + Supertest

### Quality and CI

- ESLint
- Prettier
- TypeScript strict mode
- GitHub Actions

## Project folder structure

```text
EmployeeManagementSystem/
├── .github/
│   └── workflows/
│       └── ci.yml
├── client/
│   ├── public/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── styles/
│   │   ├── types/
│   │   ├── utils/
│   │   └── __tests__/
│   ├── package.json
│   └── vite.config.ts
├── server/
│   ├── db/
│   │   ├── migrations/
│   │   ├── migrate.ts
│   │   └── seed.ts
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── types/
│   │   └── validators/
│   ├── tests/
│   └── package.json
├── .gitignore
└── README.md
```

## Prerequisites

Install the following before running the project:

- Node.js 20 LTS or newer
- npm 10 or newer
- PostgreSQL 14 or newer

These commands work in macOS/Linux terminals and Windows PowerShell.

## PostgreSQL database setup

### 1. Start PostgreSQL

Make sure the PostgreSQL service is running on your machine.

### 2. Create the database

Connect with `psql` (or pgAdmin) and run:

```sql
CREATE DATABASE employee_management;
```

For local testing you can also create:

```sql
CREATE DATABASE employee_management_test;
```

### 3. Configure environment variables

From the `server` folder, copy the example env file:

```powershell
cd server
copy .env.example .env
```

On macOS/Linux:

```bash
cd server
cp .env.example .env
```

Edit `server/.env` with your local credentials:

```env
PORT=5000
NODE_ENV=development

DB_HOST=localhost
DB_PORT=5432
DB_NAME=employee_management
DB_USER=postgres
DB_PASSWORD=your_password_here
```

Do not commit the real `.env` file. Only `.env.example` is tracked.

Optional frontend env:

```powershell
cd client
copy .env.example .env
```

By default the Vite proxy forwards `/api` to `http://localhost:5000`, so frontend env is usually unnecessary for local development.

## Installation instructions

Open two terminals, or run the commands sequentially.

### Backend

```powershell
cd server
npm install
```

### Frontend

```powershell
cd client
npm install
```

## Database migrations and seed data

Run these from the `server` folder after configuring `.env`.

```powershell
cd server
npm run db:migrate
npm run db:seed
```

- `db:migrate` applies SQL files from `server/db/migrations`
- `db:seed` inserts at least 10 realistic sample employees

## How to run the application

### Start the backend API

```powershell
cd server
npm run dev
```

API base URL: `http://localhost:5000`

Health check: `http://localhost:5000/api/health`

### Start the frontend

```powershell
cd client
npm run dev
```

App URL: `http://localhost:5173`

## API endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/health` | Health check |
| GET | `/api/employees` | List employees (supports `search`, `department`, `status`, `page`, `limit`) |
| GET | `/api/employees/:id` | Get one employee |
| POST | `/api/employees` | Create employee |
| PUT | `/api/employees/:id` | Update employee |
| DELETE | `/api/employees/:id` | Delete employee |
| GET | `/api/dashboard/stats` | Dashboard statistics |

## Frontend pages

- Dashboard
- Employee List
- Add Employee
- Edit Employee
- Not Found

## How to run tests

### Backend tests

Requires a reachable PostgreSQL database using the env vars in `server/.env` (or CI service env).

```powershell
cd server
npm run test
```

### Frontend tests

```powershell
cd client
npm run test
```

## Lint and typecheck

### Backend

```powershell
cd server
npm run lint
npm run typecheck
```

### Frontend

```powershell
cd client
npm run lint
npm run typecheck
```

## Format code

```powershell
cd server
npm run format
```

```powershell
cd client
npm run format
```

## Production builds

```powershell
cd server
npm run build
```

```powershell
cd client
npm run build
```

Backend build output: `server/dist`  
Frontend build output: `client/dist`

Start the compiled backend with:

```powershell
cd server
npm start
```

## GitHub Actions CI pipeline

Workflow file: `.github/workflows/ci.yml`

It runs on:

- pushes to `main`
- pull requests targeting `main`

The pipeline:

1. Checks out the repository
2. Sets up Node.js 20 LTS
3. Installs frontend and backend dependencies with `npm ci`
4. Runs ESLint for both apps
5. Runs TypeScript type checking for both apps
6. Starts a PostgreSQL 16 service container for backend tests
7. Runs frontend and backend tests
8. Builds frontend and backend for production

If any lint, typecheck, test, or build step fails, the workflow fails.

## Important files and their purpose

| Path | Purpose |
| --- | --- |
| `client/src/App.tsx` | Frontend routes |
| `client/src/api/` | Axios API helpers |
| `client/src/pages/` | Dashboard and employee pages |
| `client/src/components/` | Reusable UI components |
| `server/src/app.ts` | Express app setup |
| `server/src/routes/` | API route definitions |
| `server/src/controllers/` | Request handlers |
| `server/src/services/` | Business logic and SQL queries |
| `server/src/config/database.ts` | PostgreSQL connection pool |
| `server/db/migrations/` | SQL schema migrations |
| `server/db/seed.ts` | Sample employee data |
| `.github/workflows/ci.yml` | Continuous integration |

## Learning goals this project supports

- Separating frontend and backend in a monorepo
- Building typed REST APIs
- Using parameterized SQL with PostgreSQL
- Writing validation and error handling
- Testing APIs and UI logic
- Automating quality checks with GitHub Actions
