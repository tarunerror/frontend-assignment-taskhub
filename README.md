# Task Management App

A full-stack MERN application for managing tasks with authentication.

## Tech Stack
- **Frontend**: React (Vite), TailwindCSS, React Router, Axios
- **Backend**: Node.js, Express, MongoDB (Mongoose)
- **Auth**: JWT, bcryptjs

## Prerequisites
- Node.js (v14+)
- MongoDB (Local or Atlas URI)

## Installation

### 1. Clone & Install Dependencies

```bash
# Root directory
npm install

# Server
cd server
npm install

# Client
cd ../client
npm install
```

### 2. Environment Variables

Create `server/.env`:
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/taskapp
JWT_SECRET=your_secret_key
NODE_ENV=development
```

### 3. Run Application

**Development (Concurrent)**
```bash
# Currently not configured to run both with one command, run separately:

# Terminal 1 (Server)
cd server
npm run dev

# Terminal 2 (Client)
cd client
npm run dev
```

The frontend will run on `http://localhost:5173` and proxy API calls to `http://localhost:5000`.

## Features
- Register/Login
- Dashboard with Task List
- Create, Edit, Delete Tasks
- Filter by Status & Priority
- Search Tasks
- Update Profile
