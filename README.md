<<<<<<< HEAD
# PrepConnect

PrepConnect is a role-aware alumni–student career community. Students ask questions, explore alumni and interview experiences, and request mentorship. Alumni share placement experiences and answer questions. Administrators manage companies, users, and content.

## Stack and architecture

- React 18 + Vite, React Router, Axios, responsive CSS
- Express 4 REST API, PostgreSQL (`pg`), JWT, bcryptjs, Zod
- Security: Helmet, CORS allow-list, rate limiting, parameterized SQL, authorization middleware

The client uses `Authorization: Bearer <JWT>` for API requests. The server checks authentication, role permission, validation, and resource ownership before a controller query. JSON replies use `{ success, data }`; errors use `{ success: false, message }`.

## Features

- Student/alumni sign-up, JWT login, current user, profile management
- Student, alumni, and admin dashboards with live database counts
- Discussions and replies; searchable discussions
- Questions, alumni answers, accepted answer workflow
- Searchable company, alumni, and experience directories
- Alumni experience submission and student mentorship requests
- Notifications for mentorship requests
- Admin company CRUD, user viewing/status/role management APIs, and discussion moderation APIs

## Run locally

1. Create a PostgreSQL database named `prepconnect`.
2. Copy `backend/.env.example` to `backend/.env`; set `DATABASE_URL` and a strong `JWT_SECRET`. The frontend API URL is configured in `frontend/.env` as `VITE_API_URL` (default: `http://localhost:5000/api`).
3. Run the database scripts:

```bash
psql "$DATABASE_URL" -f database/schema.sql
psql "$DATABASE_URL" -f database/seed.sql
```

4. Install and start:

```bash
npm run install:all
npm run dev
```

Open `http://localhost:5174`. API health is at `http://localhost:5000/health`.

## Demo accounts

The seed file defines `maya@student.demo` (student), `arjun@alumni.demo` (alumni), and `admin@prepconnect.demo` (admin). Their shared password is `DemoPass123!`.

## Database

`database/schema.sql` has normalized tables for users; role profiles; companies; experiences; discussions/comments; questions/answers; mentorship requests; and notifications. Foreign keys, check constraints, unique email/request constraints, indexes, and timestamps are included. PostgreSQL's `pgcrypto` extension supplies UUIDs.

## API highlights

| Area | Endpoints |
| --- | --- |
| Auth | `POST /api/auth/register`, `/login`; `GET /api/auth/me` |
| Community | `GET/POST /api/discussions`, `/questions`, `/experiences`; comments and answers as nested routes |
| Directories | `GET /api/alumni`, `/companies`, `/users` (admin) |
| Mentorship | `GET/POST /api/mentorship`, `PATCH /api/mentorship/:id` |
| Admin | company CRUD, `PATCH /api/users/:id`, `PATCH /api/moderation/discussions/:id` |

See [API_DOCUMENTATION.md](API_DOCUMENTATION.md) for a route and permission reference.
# prep-connect
=======
