# API Documentation

Base URL: `http://localhost:5000/api/v1`

All responses follow this shape:

```json
// Success
{ "success": true, "message": "...", "data": {}, "meta": { "page": 1, "limit": 10, "total": 100, "totalPages": 10 } }

// Error
{ "success": false, "message": "...", "errors": [] }
```

## Auth (`/auth`) — implemented

| Method | Endpoint                | Auth required | Description                          |
|--------|--------------------------|----------------|---------------------------------------|
| POST   | `/auth/register`         | No             | Register candidate or recruiter       |
| POST   | `/auth/verify-email`     | No             | Verify email with token               |
| POST   | `/auth/login`            | No             | Login, returns access token + sets refresh cookie |
| POST   | `/auth/refresh`          | No (cookie)    | Rotate refresh token, get new access token |
| POST   | `/auth/logout`           | No (cookie)    | Revoke current refresh token          |
| POST   | `/auth/logout-all`       | Yes            | Revoke all refresh tokens for user    |
| POST   | `/auth/forgot-password`  | No             | Send password reset email             |
| POST   | `/auth/reset-password`   | No             | Reset password with token             |
| POST   | `/auth/change-password`  | Yes            | Change password (logged in)           |
| GET    | `/auth/me`                | Yes            | Get current authenticated user        |

### Register

```http
POST /auth/register
{
  "firstName": "Rahul",
  "lastName": "Verma",
  "email": "rahul@example.com",
  "password": "Password@123",
  "role": "candidate"
}
```

### Login

```http
POST /auth/login
{ "email": "rahul@example.com", "password": "Password@123" }
```

Returns `data.accessToken`. The refresh token is set as an HttpOnly cookie automatically — the frontend never touches it directly.

## Planned route groups (later phases)

`/users`, `/profiles`, `/skills`, `/companies`, `/jobs`, `/applications`, `/saved-jobs`, `/posts`, `/comments`, `/connections`, `/conversations`, `/messages`, `/notifications`, `/subscriptions`, `/payments`, `/admin` — documented here as each phase ships.
