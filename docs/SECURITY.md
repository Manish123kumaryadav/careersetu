# Security

- **Passwords:** bcrypt, 12 salt rounds. Never logged or returned in any API response.
- **Access tokens:** short-lived JWT (15 min default), sent as `Authorization: Bearer`.
- **Refresh tokens:** long-lived JWT (7 days), stored **only** as an HttpOnly, SameSite cookie scoped to `/api/v1/auth` — never accessible to frontend JS. Rotated on every use (old token revoked, new one issued). Hash of the token is stored in `refresh_tokens`; the raw token is never persisted.
- **Password reset / email verification tokens:** random 32-byte opaque tokens, only the SHA-256 hash is stored, single-use, time-limited (1h / 24h).
- **Rate limiting:** global limiter (300 req / 15 min / IP) plus a stricter limiter on `/auth/register`, `/auth/login`, `/auth/forgot-password` (20 req / 15 min / IP) to slow brute-force and credential stuffing.
- **Headers:** Helmet sets standard security headers (CSP baseline, no `X-Powered-By`, etc).
- **CORS:** allowlist restricted to `CLIENT_URL` with `credentials: true`.
- **Input validation:** every write endpoint validated with Joi before touching the database; unknown fields stripped.
- **SQL injection:** mitigated by exclusive use of Sequelize parameterized queries — no raw string-concatenated SQL anywhere.
- **Authorization:** `protect` middleware verifies the JWT and loads the live user (rejects suspended accounts); `authorize(...roles)` middleware enforces role-based access on top of that. Ownership checks (e.g. "can only edit your own job posting") are added per-resource as those modules ship.
- **Secrets:** never committed — `.env` is gitignored, only `.env.example` / `.env.development` (safe defaults, no real secrets) are tracked.
- **Logout security:** "logout" revokes the current refresh token; "logout all devices" revokes every refresh token for the user (used automatically on password change/reset too).

## Still to do (later phases)
- File upload validation (type/size) for resume & image uploads via Multer + Cloudinary (Phase 3).
- Audit logging for admin actions (Phase 9).
- CSRF considerations for cookie-based refresh flow if the API is ever consumed cross-site outside the SPA.
