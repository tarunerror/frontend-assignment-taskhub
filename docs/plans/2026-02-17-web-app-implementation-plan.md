# Implementation Plan - Scalable Web App

## Phase 1: Backend Foundation (Express + MongoDB)
- [ ] **Step 1: Server Setup**
    - Initialize `server/` directory with `package.json`
    - Install dependencies (`express`, `mongoose`, `dotenv`, `cors`, `helmet`, `morgan`)
    - Create `server.js` and basic Express app structure
    - Connect to MongoDB

- [ ] **Step 2: User Model & Auth Routes**
    - Create `User` schema (name, email, password)
    - Install `bcryptjs`, `jsonwebtoken`, `express-validator`
    - Implement `POST /api/auth/register` (hashing password)
    - Implement `POST /api/auth/login` (generating JWT)

- [ ] **Step 3: Auth Middleware & Profile**
    - Create `auth` middleware to verify JWT
    - Implement `GET /api/auth/me` and `PUT /api/auth/profile`
    - Protect routes with middleware

- [ ] **Step 4: Task Management API**
    - Create `Task` schema (title, desc, status, priority, user_ref)
    - Implement CRUD: `GET`, `POST`, `PUT`, `DELETE /api/tasks`
    - Add search (regex) and filtering (status/priority) to `GET /api/tasks`

## Phase 2: Frontend Implementation (React + Vite)
- [ ] **Step 5: Client Setup**
    - Initialize `client/` using Vite (React)
    - Install `tailwindcss`, `axios`, `react-router-dom`, `react-hot-toast`
    - Configure proxy for dev server

- [ ] **Step 6: Auth Context & API Client**
    - Create `api` utility with Axios interceptors (attach token)
    - Create `AuthProvider` context (login, register, logout state)
    - Create `ProtectedRoute` component

- [ ] **Step 7: Auth Pages**
    - Create `LoginPage` with form validation
    - Create `RegisterPage` with form validation
    - Create basic `Navbar`

- [ ] **Step 8: Dashboard & Task CRUD**
    - Create `TaskCard` component
    - Create `TaskForm` (modal or separate page) for Create/Edit
    - Implement `Dashboard` page with Task List
    - Connect UI to API

- [ ] **Step 9: Search & Filter UI**
    - Add Search bar and Dropdowns to Dashboard
    - Hook up to API query parameters

- [ ] **Step 10: Final Polish & Docs**
    - Profile page implementation
    - Export Postman collection
    - Write `docs/SCALING.md`
    - Update README
