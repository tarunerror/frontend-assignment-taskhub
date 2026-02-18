# Web App Rebuild Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Rebuild the assignment project from scratch with secure auth, protected dashboard, and task CRUD with search/filter.

**Architecture:** Use a monorepo-style layout with `client/` and `server/`. Backend provides JWT-protected REST APIs over MongoDB. Frontend consumes APIs through a centralized HTTP client and protected route wrappers.

**Tech Stack:** React, Vite, TailwindCSS, React Router, React Hook Form, Zod, Express, Mongoose, JWT, bcrypt, Vitest, Supertest.

---

### Task 1: Scaffold project structure

**Files:**
- Create: `README.md`
- Create: `.gitignore`
- Create: `client/*`
- Create: `server/*`

**Step 1: Create base directories**
Run: `mkdir client, server, docs, docs/plans`
Expected: directories exist

**Step 2: Initialize package manifests**
Run: `npm init -y` inside `client` and `server`
Expected: `package.json` in both

**Step 3: Add root documentation stubs**
Create minimal `README.md` and `.gitignore`
Expected: root docs present

### Task 2: Backend authentication and profile via TDD

**Files:**
- Create: `server/tests/auth.test.js`
- Create: `server/tests/profile.test.js`
- Create/Modify: `server/src/**`

**Step 1: Write failing auth tests**
Create register/login behavior tests using Supertest
Expected: tests fail with missing app/routes

**Step 2: Implement minimal auth app code**
Create Express app, models, controllers, JWT issuance, password hashing
Expected: auth tests pass

**Step 3: Write failing profile tests**
Add `GET/PATCH /api/profile` tests with auth token
Expected: fail before profile handlers

**Step 4: Implement profile endpoints**
Add protected route and update logic
Expected: profile tests pass

### Task 3: Backend task CRUD/search/filter via TDD

**Files:**
- Create: `server/tests/tasks.test.js`
- Modify: `server/src/models/Task.js`
- Modify: `server/src/controllers/taskController.js`
- Modify: `server/src/routes/taskRoutes.js`

**Step 1: Write failing task CRUD tests**
Test create/read/update/delete plus unauthorized access behavior
Expected: fail for missing task routes

**Step 2: Implement minimal task endpoints**
Add owner-scoped CRUD controllers and routes
Expected: CRUD tests pass

**Step 3: Write failing search/filter tests**
Test query params (`search`, `status`, `priority`)
Expected: fail until filter logic added

**Step 4: Implement query filtering**
Add query builder and sorting
Expected: all task tests pass

### Task 4: Frontend auth and protected routing

**Files:**
- Create: `client/src/context/AuthContext.jsx`
- Create: `client/src/components/ProtectedRoute.jsx`
- Create: `client/src/pages/Login.jsx`
- Create: `client/src/pages/Register.jsx`
- Create: `client/src/lib/api.js`

**Step 1: Build route skeleton and auth context**
Wire React Router and auth provider
Expected: public/protected routes render correctly

**Step 2: Implement login/register forms with validation**
Use React Hook Form + Zod and backend API
Expected: successful auth persists token and redirects

**Step 3: Add logout flow**
Clear token and redirect to login
Expected: protected pages inaccessible after logout

### Task 5: Frontend dashboard/profile/task management

**Files:**
- Create: `client/src/pages/Dashboard.jsx`
- Create: `client/src/pages/Profile.jsx`
- Create: `client/src/components/TaskForm.jsx`
- Create: `client/src/components/TaskCard.jsx`
- Create: `client/src/components/Navbar.jsx`

**Step 1: Build profile page**
Fetch and update profile via API
Expected: persisted profile updates

**Step 2: Build dashboard CRUD UI**
Task create/edit/delete with optimistic refresh
Expected: full CRUD from UI

**Step 3: Add search/filter UI**
Hook controls to query params and reload list
Expected: visible filtered results

### Task 6: Documentation and verification

**Files:**
- Create: `docs/postman_collection.json`
- Create: `docs/SCALING.md`
- Update: `README.md`

**Step 1: Run verification commands**
Run backend tests and frontend build
Expected: green tests and successful build

**Step 2: Add Postman collection / API docs**
Document auth/profile/tasks endpoints
Expected: reproducible API usage docs

**Step 3: Add scaling notes**
Document production scaling approach
Expected: explicit architecture evolution path

