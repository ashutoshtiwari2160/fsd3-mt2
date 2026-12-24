
```https://fsd3-mt2-frontend.onrender.com/```
# Campus Event Registration System

A full-stack React, Node.js, Express.js, and MongoDB application for managing campus events and student registrations.

## Student

- Name: Ashutosh Tiwari
- Roll Number: 2500320100332

## Project Structure

```text
frontend/  - React (Vite) client
backend/   - Express and Mongoose API
```

## Prerequisites

- Node.js 18+
- MongoDB local instance or MongoDB Atlas

## Backend Setup

```powershell
cd backend
Copy-Item .env.example .env
npm install
npm run dev
```

Set `MONGO_URI` in `backend/.env`:

```text
MONGO_URI=mongodb://127.0.0.1:27017/CampusEventDB
PORT=5000
FRONTEND_URL=http://localhost:5173
```

The backend runs at `http://localhost:5000`.

## Frontend Setup

```powershell
cd frontend
Copy-Item .env.example .env
npm install
npm run dev
```

Set `VITE_API_URL` in `frontend/.env`:

```text
VITE_API_URL=http://localhost:5000/api
```

The frontend runs at `http://localhost:5173`.

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/events` | Add an event |
| GET | `/api/events` | List events |
| DELETE | `/api/events/:id` | Delete an event |
| POST | `/api/registrations` | Register a student |
| GET | `/api/registrations` | List registrations |

## MongoDB

Database: `CampusEventDB`

Collections: `events` and `registrations`
