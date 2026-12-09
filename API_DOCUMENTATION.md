# API documentation

All API endpoints return JSON. Authenticated endpoints require `Authorization: Bearer <token>`.

| Endpoint | Method | Access |
| --- | --- | --- |
| `/api/auth/register`, `/api/auth/login` | POST | Public |
| `/api/auth/me`, `/api/dashboard`, `/api/profile` | GET | Signed in |
| `/api/profile` | PATCH | Signed in (non-admin) |
| `/api/discussions`, `/api/questions`, `/api/experiences` | GET | Signed in |
| `/api/discussions` | POST | Signed in |
| `/api/questions` | POST | Student |
| `/api/experiences` | POST | Alumni |
| `/api/discussions/:id/comments`, `/api/questions/:id/answers` | POST | Signed in / Alumni-admin |
| `/api/mentorship` | GET/POST | Signed in / Student |
| `/api/alumni`, `/api/companies`, `/api/notifications` | GET | Signed in |
| `/api/companies` | POST/PATCH/DELETE | Admin |
| `/api/users`, `/api/users/:id`, `/api/moderation/discussions/:id` | GET/PATCH | Admin |

Search query parameters: `search` for alumni, companies, discussions, questions, and experiences; `category` for discussions; `difficulty` for experiences.
