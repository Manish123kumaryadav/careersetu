# Features Roadmap

Status of the 10-phase implementation plan.

| Phase | Scope                                                              | Status        |
|-------|----------------------------------------------------------------------|---------------|
| 1     | Monorepo, frontend/backend setup, MySQL, Docker, base design system  | ✅ Done       |
| 2     | Auth, roles, email verification, forgot/reset password, protected routes | ✅ Done   |
| 3     | Candidate profile, skills, education, experience, resume upload, profile completion | ⏳ Next |
| 4     | Company profile, recruiter management, job CRUD, job search & filters | ⏳ Planned |
| 5     | Job applications, saved jobs, application tracking, applicant management | ⏳ Planned |
| 6     | Posts, likes, comments, connections, professional search             | ⏳ Planned |
| 7     | Real-time messaging (Socket.io), notifications                       | ⏳ Planned |
| 8     | Resume builder, premium plans, payments                              | ⏳ Planned |
| 9     | Admin dashboard, user/company management, reports, analytics         | ⏳ Planned |
| 10    | Testing, security review, performance optimization, deployment docs  | ⏳ Planned |

Each phase, once built, gets: migrations + seeders, controller/service/repository backend code wired to real routes, matching frontend pages connected to real APIs (no mock data), and updates to `API_DOCUMENTATION.md` / `DATABASE_DOCUMENTATION.md`.
