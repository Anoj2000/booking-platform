# Booking Platform REST API

A backend REST API built with **NestJS** + **TypeORM** that lets authenticated staff manage services, and lets customers create bookings against those services without needing an account.

Built for the EN2H Software Engineer Intern (NestJS) technical assessment.

## Project Overview

- **Auth**: JWT-based register/login.
- **Services**: full CRUD, protected — only logged-in users can manage services.
- **Bookings**: create/list/get/update-status/cancel — public, no login required, per the assignment's business rules.
- **Business rules enforced**: booking must reference a real service, booking date can't be in the past, a cancelled booking can never be marked completed, and (bonus) duplicate bookings for the same service/date/time slot are blocked.

## Tech Stack

- NestJS + TypeScript
- TypeORM
- SQLite by default (zero setup) — PostgreSQL supported by flipping one env var
- JWT auth via `@nestjs/jwt` + Passport
- Swagger for API docs
- class-validator / class-transformer for request validation

## Installation Steps

```bash
git clone <your-repo-url>
cd booking-platform
npm install
cp .env.example .env
```

## Environment Variables

Copy `.env.example` to `.env` and adjust as needed:

| Variable | Description | Default |
|---|---|---|
| `PORT` | Port the API listens on | `3000` |
| `DB_TYPE` | `sqlite` or `postgres` | `sqlite` |
| `SQLITE_PATH` | File path for the SQLite DB (only used when `DB_TYPE=sqlite`) | `db.sqlite` |
| `DB_HOST` / `DB_PORT` / `DB_USERNAME` / `DB_PASSWORD` / `DB_NAME` | Postgres connection details (only used when `DB_TYPE=postgres`) | — |
| `JWT_SECRET` | Secret used to sign JWTs — change this in production | — |
| `JWT_EXPIRES_IN` | Token expiry | `1d` |

## Database Setup

**Option A — SQLite (default, easiest, no server needed):**
Leave `DB_TYPE=sqlite` in `.env`. Nothing else to install.

**Option B — PostgreSQL (preferred for production):**
1. Create a database: `createdb booking_platform`
2. Set `DB_TYPE=postgres` in `.env` and fill in `DB_HOST`, `DB_PORT`, `DB_USERNAME`, `DB_PASSWORD`, `DB_NAME`.

## Running Migrations

Migrations live in `src/migrations`. Run them after install and whenever entities change:

```bash
npm run migration:run
```

To generate a new migration after changing an entity:

```bash
npx typeorm-ts-node-commonjs migration:generate src/migrations/YourMigrationName -d src/config/typeorm.config.ts
```

> Note: `synchronize` is disabled on purpose — schema changes always go through migrations, never auto-sync, so nothing gets silently altered in production.

## Running the Application

```bash
# development (watch mode)
npm run start:dev

# production
npm run build
npm run start:prod
```

The API runs at `http://localhost:3000` by default.

## API Documentation

Swagger UI is available once the app is running:

```
http://localhost:3000/api/docs
```

It documents every route, request/response shape, and lets you authorize with a Bearer token to try protected `/services` routes directly from the browser.

## API Overview

### Auth (public)
| Method | Route | Description |
|---|---|---|
| POST | `/auth/register` | Create an account |
| POST | `/auth/login` | Log in, returns a JWT |

### Services (**requires `Authorization: Bearer <token>`**)
| Method | Route | Description |
|---|---|---|
| POST | `/services` | Create a service |
| GET | `/services` | List services (paginated) |
| GET | `/services/:id` | Get one service |
| PATCH | `/services/:id` | Update a service |
| DELETE | `/services/:id` | Delete a service |

### Bookings (public — no login required)
| Method | Route | Description |
|---|---|---|
| POST | `/bookings` | Create a booking |
| GET | `/bookings` | List bookings (pagination, `status` filter, `search`) |
| GET | `/bookings/:id` | Get one booking |
| PATCH | `/bookings/:id/status` | Update booking status |
| PATCH | `/bookings/:id/cancel` | Cancel a booking |

## Assumptions Made

- Since the spec doesn't require auth on bookings, `GET /bookings` and `GET /bookings/:id` were also left public and unfiltered by user, matching "customers can create bookings without authentication."
- `duration` is stored in minutes and `price` as a decimal.
- A cancelled booking's date/time slot is treated as free again (so it doesn't block new bookings), only active (non-cancelled) bookings count toward the duplicate-slot check.
- Deleting a service that has existing bookings is restricted at the DB level (`ON DELETE RESTRICT`) rather than cascading, to avoid silently orphaning booking history.

## Future Improvements

- Refresh tokens + token revocation
- Role-based access control (e.g. admin vs staff)
- Unit + e2e test suite (Jest is already configured by Nest, just needs test files)
- Rate limiting on the public `/bookings` endpoint to prevent abuse
- Dockerfile + docker-compose for one-command Postgres + API startup
- Email confirmation to customers on booking creation

## Project Structure

```
src/
 ├── auth/          # register, login, JWT strategy & guard
 ├── users/         # user entity + service
 ├── services/      # Service CRUD (protected)
 ├── bookings/      # Booking module (public) + business rules
 ├── common/filters # global exception filter
 ├── config/        # TypeORM datasource config
 ├── migrations/    # DB migrations
 ├── app.module.ts
 └── main.ts
```
