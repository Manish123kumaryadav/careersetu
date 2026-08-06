# CareerSetu

**Connecting Talent to Opportunity**

A modern professional networking, job search, recruitment, and career-growth platform.

> **Status: Phase 1 of 10 complete.** Foundation (monorepo, design system, database, Docker) plus Phase 2 (full authentication) are implemented and working end-to-end. Remaining phases (profile, jobs, feed, network, messaging, resume builder, payments, admin) are being built incrementally — see `docs/FEATURES.md` roadmap.

---

## Features implemented so far

- Candidate & recruiter registration with email verification
- Login / logout / logout-all-devices
- JWT access tokens (15 min) + rotating refresh tokens (7 days, HttpOnly cookie)
- Forgot password / reset password / change password
- Role-based route protection (candidate / recruiter / admin)
- Central API response format, validation (Joi), rate limiting, security headers
- React + Redux Toolkit frontend with auto token-refresh Axios interceptor
- CareerSetu design system (Tailwind) matching the reference UI
- Docker Compose (MySQL + backend + frontend)
- CI (GitHub Actions) for lint/test/build

## Technology stack

**Frontend:** React, Vite, React Router, Redux Toolkit, Axios, Tailwind CSS, React Hook Form + Yup, Recharts, Socket.io Client

**Backend:** Node.js, Express, MySQL 8, Sequelize, JWT, bcrypt, Socket.io, Multer, Cloudinary, Nodemailer, Helmet, express-rate-limit

## Folder structure

```text
careersetu/
├── frontend/       React app
├── backend/        Express API
├── database/       Sequelize migrations & seeders
├── docs/           Architecture, API, DB, deployment docs
├── .github/        CI workflows
└── docker-compose.yml
```

## Getting started (local, without Docker)

### 1. Database

```bash
# Start a local MySQL 8 instance, then create the database
mysql -u root -p -e "CREATE DATABASE careersetu_db;"
# import the supplied MariaDB schema, then add the auth token tables
mysql -u root -p careersetu_db < path/to/careersetu_db.sql
mysql -u root -p careersetu_db < database/careersetu_db_patch.sql
```

### 2. Backend

```bash
cd backend
cp .env.example .env
# edit .env: set DB_USER, DB_PASSWORD, JWT_ACCESS_SECRET, JWT_REFRESH_SECRET
npm install
npm run migrate
npm run seed        # creates demo users (see below)
npm run dev          # http://localhost:5000
```

Demo seeded accounts (password for all: `Password@123`):

| Role      | Email                       |
|-----------|------------------------------|
| Candidate | candidate@careersetu.com     |
| Recruiter | recruiter@careersetu.com     |
| Admin     | admin@careersetu.com         |

### 3. Frontend

```bash
cd frontend
cp .env.example .env
npm install
npm run dev          # http://localhost:5173
```

## Getting started (Docker)

```bash
cp backend/.env.example backend/.env   # fill in secrets
docker compose up --build
```

- Frontend: http://localhost:5173
- Backend API: http://localhost:5000/api/v1

## Commands reference

| Command                          | Where     | What it does                    |
|-----------------------------------|-----------|----------------------------------|
| `npm run dev`                     | frontend  | Start Vite dev server            |
| `npm run build`                   | frontend  | Production build                 |
| `npm run dev`                     | backend   | Start API with nodemon           |
| `npm run migrate`                 | backend   | Run Sequelize migrations         |
| `npm run migrate:undo`            | backend   | Roll back last migration         |
| `npm run seed`                    | backend   | Run seeders (demo data)          |
| `npm test`                        | backend   | Run Jest + Supertest tests       |

## API

Base path: `/api/v1`. See `docs/API_DOCUMENTATION.md`.

## Security

See `docs/SECURITY.md`.

## Platform API now available

The schema-backed endpoints are available under `/api/v1` after authentication:

- `GET/PATCH /profile/me`, education, experience, and skills endpoints
- job search, job creation, saving, applying, and application tracking
- feed posts, likes, comments, connections, conversations/messages, and notifications

The React dashboard exposes the feed, jobs, profile, applications, and network views. Recruiter company administration, subscription payments, resume rendering, and admin reporting still need their respective product workflows before they can be described as complete UI modules.
