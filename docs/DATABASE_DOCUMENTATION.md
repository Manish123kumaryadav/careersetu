# Database Documentation

**Engine:** MySQL 8, ORM: Sequelize (migrations in `database/migrations`, seeders in `database/seeders`)
**Database name:** `careersetu_db`

## Tables implemented (Phase 1–2)

### `users`
Soft-deletable (`paranoid: true`). Columns: `id (UUID PK)`, `firstName`, `lastName`, `email (unique)`, `password (bcrypt hash)`, `role (enum: candidate/recruiter/admin)`, `isEmailVerified`, `status (active/suspended)`, `lastLoginAt`, timestamps, `deletedAt`.
Indexes: `email`, `role`.

### `profiles`
One-to-one with `users`. Columns: headline, about, avatarUrl, coverUrl, location, currentTitle, currentCompany, resumeUrl, portfolioUrl, githubUrl, profileCompletion, visibility.

### `refresh_tokens`
Stores only the SHA-256 **hash** of each refresh token (never the raw token) for rotation and revocation tracking. Columns: userId, tokenHash, expiresAt, revoked, userAgent, ip.

### `email_verification_tokens` / `password_reset_tokens`
Same hash-only pattern as refresh tokens. Single-use (`used` flag), time-limited (`expiresAt`).

## Planned tables (later phases)

```
skills, user_skills, educations, experiences
companies, company_recruiters
jobs, job_skills, job_applications, saved_jobs
posts, post_likes, comments
connections
conversations, messages
notifications
subscription_plans, user_subscriptions, payments
audit_logs
```

## Conventions

- Every table: `createdAt` / `updatedAt` (Sequelize timestamps). Soft-delete (`deletedAt`) only on tables where recovery matters (currently: `users`).
- All primary keys are UUIDv4, not auto-increment integers (avoids ID enumeration).
- Sensitive tokens are **never** stored raw — only their SHA-256 hash.
- Multi-step writes (e.g. register: create user + profile + verification token) run inside a Sequelize `transaction`.

## Commands

```bash
cd backend
npm run migrate         # apply migrations
npm run migrate:undo    # roll back last migration
npm run seed            # insert demo users
npm run seed:undo       # remove seeded data
```
