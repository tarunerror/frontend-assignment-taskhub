# Frontend Assignment: Auth + Dashboard App

This repository contains a full-stack assignment implementation with:
- JWT authentication (`register`, `login`, `logout`)
- Protected frontend routes (`/dashboard`, `/profile`)
- Profile fetch and update
- Task CRUD with search and filter
- Backend tests and frontend tests

## Tech Stack
- Frontend: React, Vite, Bootstrap, React Router, React Hook Form, Zod, Axios
- Backend: Node.js, Express, MongoDB (Mongoose), bcryptjs, JWT, Zod
- Testing: Vitest, Supertest, MongoDB Memory Server, Testing Library

## Repository Structure
- `client/`: frontend app
- `server/`: backend API
- `docs/postman_collection.json`: API collection
- `docs/SCALING.md`: production scaling notes
- `docs/plans/`: design and implementation planning docs

## Prerequisites
- Node.js 20+
- npm 10+
- MongoDB instance (local or hosted)

## Environment Setup

### Backend
1. Copy `server/.env.example` to `server/.env`
2. Update values:
- `MONGODB_URI`
- `JWT_SECRET`

### Frontend
1. Copy `client/.env.example` to `client/.env`
2. Update `VITE_API_URL` if backend is not running on `http://localhost:5000/api`

## Install Dependencies

```bash
cd server && npm install
cd ../client && npm install
```

## Run Locally

### Start backend
```bash
cd server
npm run dev
```

### Start frontend
```bash
cd client
npm run dev
```

Frontend will run on `http://localhost:5173` by default.

## Test and Build

### Backend tests
```bash
cd server
npm test
```

### Frontend tests
```bash
cd client
npm test
```

### Frontend production build
```bash
cd client
npm run build
```

## API Endpoints
- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/profile`
- `PATCH /api/profile`
- `GET /api/tasks`
- `POST /api/tasks`
- `GET /api/tasks/:taskId`
- `PATCH /api/tasks/:taskId`
- `DELETE /api/tasks/:taskId`

See `docs/postman_collection.json` for ready-to-run examples.

