# Scalable Web App with Auth & Dashboard — Design

## Architecture

Monorepo with two separate applications:

```
frontend-assignment/
├── client/          # React (Vite) + TailwindCSS
├── server/          # Express.js + MongoDB (Atlas)
├── docs/            # API docs, scaling notes
└── README.md
```

- Client runs on `:5173`, server on `:5000`
- Client proxies API calls to server during development

## Backend (Express + MongoDB Atlas)

### Models

**User**
- name: String (required)
- email: String (required, unique)
- password: String (required, bcrypt hashed)
- createdAt: Date

**Task**
- title: String (required)
- description: String
- status: Enum (todo, in-progress, done) — default: todo
- priority: Enum (low, medium, high) — default: medium
- user: ObjectId (ref: User)
- createdAt: Date
- updatedAt: Date

### API Routes

| Method | Route | Auth | Purpose |
|--------|-------|------|---------|
| POST | `/api/auth/register` | No | Sign up |
| POST | `/api/auth/login` | No | Login, returns JWT |
| GET | `/api/auth/me` | Yes | Get current user profile |
| PUT | `/api/auth/profile` | Yes | Update profile (name, email) |
| GET | `/api/tasks` | Yes | List tasks (search/filter via query params) |
| POST | `/api/tasks` | Yes | Create task |
| PUT | `/api/tasks/:id` | Yes | Update task |
| DELETE | `/api/tasks/:id` | Yes | Delete task |

### Security
- JWT middleware on all protected routes
- bcrypt for password hashing
- Input validation with express-validator
- Error handling middleware

## Frontend (React + Vite + TailwindCSS)

### Pages
- `/login` — Login form with client-side validation
- `/register` — Signup form with client-side validation
- `/dashboard` — Protected. Task list with CRUD, search, filter by status/priority
- `/profile` — Protected. Display and edit user profile

### Key Components
- `ProtectedRoute` — Redirects to `/login` if no JWT token
- `Navbar` — Navigation links + logout button
- `TaskCard` — Displays individual task with edit/delete actions
- `TaskForm` — Create/edit task modal/form
- `SearchBar` — Text search across tasks
- `FilterDropdown` — Filter by status and priority

### State Management
- React Context for auth state (token + user info)
- Axios instance with JWT interceptor for all API calls

## Deliverables
1. GitHub repo with `client/` + `server/`
2. Functional register/login/logout with JWT
3. Dashboard with full CRUD on tasks
4. Postman collection in `docs/`
5. Scaling notes in `docs/SCALING.md`
