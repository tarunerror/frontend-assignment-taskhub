# Scalable Web App Design

## Goal
Build a full-stack web app with secure JWT authentication, protected dashboard routes, profile management, and CRUD for a sample entity (`tasks`), optimized for clean structure and future scaling.

## Stack Choice
- Frontend: React + Vite + TailwindCSS + React Router + React Hook Form + Zod
- Backend: Node.js + Express + MongoDB (Mongoose)
- Security: bcrypt password hashing, JWT access token middleware, route-level authorization

## Architecture
- `client/` contains presentation and app state concerns:
- `src/pages`: route pages (`Login`, `Register`, `Dashboard`, `Profile`)
- `src/components`: reusable UI pieces (forms, cards, layout)
- `src/context`: auth state + token lifecycle
- `src/lib`: API client and schema helpers
- `server/` contains API and persistence concerns:
- `src/config`: database and env setup
- `src/models`: `User`, `Task`
- `src/controllers`: request handlers
- `src/routes`: grouped endpoint mappings
- `src/middleware`: auth, validation, error handling
- `src/utils`: token helpers

## Data Model
- User:
- `name`, `email` (unique), `passwordHash`, `createdAt`, `updatedAt`
- Task:
- `title`, `description`, `status` (`todo|in_progress|done`), `priority` (`low|medium|high`), `dueDate`, `ownerId`

## API Design
- `POST /api/auth/register`: create user and return JWT + profile
- `POST /api/auth/login`: authenticate and return JWT + profile
- `GET /api/profile`: current user data
- `PATCH /api/profile`: update user profile fields
- `GET /api/tasks`: list tasks with search/filter/sort params
- `POST /api/tasks`: create task
- `GET /api/tasks/:id`: read one task (owner-only)
- `PATCH /api/tasks/:id`: update task (owner-only)
- `DELETE /api/tasks/:id`: delete task (owner-only)

## Error Handling and Validation
- Zod schemas for body/query validation on backend
- Frontend form validation mirrors backend constraints
- Unified error format:
- `{ "message": "Human readable", "errors": { ...optional } }`

## Security and Scalability Notes
- JWT required on protected endpoints via `Authorization: Bearer <token>`
- Password never stored raw; bcrypt cost factor configurable by env
- Owner scoping on task queries for multi-user safety
- Modular route/controller/service boundaries to support future extraction (e.g., task service, auth service)
- Frontend API layer centralized to swap base URL or auth strategy without page rewrites

