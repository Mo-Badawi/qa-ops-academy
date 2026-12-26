# NimbusCart API — Backend for QA OPS Case File 07

A **real** Node.js + Express + SQLite backend for the "API Testing Mastery" module.
Nothing here is mocked in JavaScript objects — every response in the QA OPS game's
Postman-style simulator comes from this actual running server.

## Stack
- Node.js + Express 5
- SQLite via Node's built-in `node:sqlite` (real SQLite, no native build step required)
- JWT authentication (`jsonwebtoken` + `bcryptjs` for password hashing)
- CORS enabled for the frontend game
- Swagger / OpenAPI docs served live at `/api-docs`

## Requirements
- Node.js **v22.13+** (this project uses the built-in `node:sqlite` module, which is
  available without a flag from Node 22.13 onward — check with `node --version`)

## Install & Run
```bash
cd kits/backend
npm install
npm start
```
The server starts on **http://localhost:3000** by default (configurable via `.env` / `PORT`).
Swagger UI: **http://localhost:3000/api-docs**
Health check: **http://localhost:3000/api/health**

On first run, the SQLite database file (`db/nimbuscart.sqlite`) is created automatically
and seeded with sample categories, products, and two accounts:

| Email                     | Password     | Role     |
|---------------------------|--------------|----------|
| layla@nimbuscart.com      | QaOps!2026   | admin    |
| shopper@nimbuscart.com    | Shopper!123  | customer |

Delete `db/nimbuscart.sqlite` at any time to reset to a fresh seeded state.

## Project Structure
```
qa-ops-api/
├── server.js              # Express app entry point
├── db/
│   └── database.js        # Schema creation + seed data (real SQLite)
├── middleware/
│   ├── auth.js            # JWT verification + admin-role guard
│   └── rateLimit.js       # In-memory rate limiter (for testing 429s)
├── routes/
│   ├── auth.js            # register / login / logout / profile
│   ├── products.js        # CRUD + pagination/filtering/sorting
│   ├── cart.js             # cart CRUD
│   ├── orders.js           # checkout + order history
│   ├── wishlist.js         # wishlist CRUD
│   └── users.js             # user admin endpoints
├── docs/
│   └── openapi.json       # OpenAPI 3.0 spec, served via Swagger UI
├── package.json
└── .env.example            # copy to .env to change PORT or JWT_SECRET
```

## Endpoints
See `/api-docs` for the full interactive Swagger documentation, or `docs/openapi.json`
directly. Endpoints cover: Authentication, Products, Cart, Orders, Wishlist, Users —
supporting GET/POST/PUT/DELETE with realistic 400/401/403/404/409/422/429/500 error
responses for negative testing practice.

## Using this with the QA OPS game
Open `qa-ops-module-07.html` or `qa-ops-module-08.html` in your browser **while this
server is running** — both modules send real `fetch()` requests to `http://localhost:3000`.
If the server isn't running, the game will show real connection errors, exactly like a
QA engineer would see against a downed environment.

## Module 13: A Real GitHub Actions CI Workflow (added for "CI/CD & DevOps for QA Engineers")
`.github/workflows/ci.yml` is a real, valid GitHub Actions workflow — not a mockup. It
installs dependencies, starts the API, and runs two real smoke tests (health check,
login flow), uploading the server log as a build artifact on any failure. Its YAML was
validated with a real parser, and every shell step in it was actually run locally
against the live server before delivery — the health check and login smoke test both
pass for real. If you push this repository to GitHub, this workflow runs as-is on
every push/PR to `main`.

## Module 12: Real Security Hardening (added for "Security Testing for QA Engineers")
Building this module's Security Lab surfaced two genuine, real security gaps in the
backend — both found and fixed, not just talked about:

1. **Logout didn't actually invalidate tokens.** `POST /api/auth/logout` flagged the
   session as `revoked` in the database, but `requireAuth` only ever checked the JWT's
   signature and expiry — it never consulted that flag. A "logged out" token remained
   fully valid and usable until it naturally expired two hours later. **Fixed**:
   `requireAuth` now checks `sessions.revoked` on every authenticated request.
2. **No account lockout existed.** Unlimited login attempts were allowed against any
   account. **Fixed**: `middleware/accountLockout.js` now locks an account for 10
   minutes after 5 failed attempts within a 15-minute window, returning `423 Locked`.

Also added: real security response headers via `helmet` (`X-Content-Type-Options`,
`X-Frame-Options`, `Strict-Transport-Security`, `Referrer-Policy`, and removal of the
`X-Powered-By` header that reveals the framework in use).

All three were verified live with curl before delivery — see the commands in this
project's git history / the module's own Security Lab chapters for the exact checks.

## Module 9: The Real Storefront (added for "Automation Testing Mastery")
Selenium automates real web pages — so Case File 09 needed one. This project now also
serves a small, real, static e-commerce frontend at **http://localhost:3000/shop/**,
wired to the real API above via `fetch()`. Every element id here is a deliberate,
stable automation target:

| Page | Path | Key locators |
|---|---|---|
| Landing | `/shop/index.html` | — |
| Log In | `/shop/login.html` | `#email`, `#password`, `#login-btn`, `#error-message` |
| Register | `/shop/register.html` | `#name`, `#email`, `#password`, `#register-btn` |
| Products | `/shop/products.html` | `#search-input`, `#category-filter`, `#search-btn`, `.add-to-cart-btn` |
| Cart | `/shop/cart.html` | `.qty-input`, `.remove-btn`, `#checkout-btn` |
| Orders | `/shop/orders.html` | `.order-status` |

This is what the accompanying `qa-ops-automation-framework.zip` (a real Java + Maven +
Selenium + TestNG project) automates against.
Module 8 needs a database students can freely `INSERT`/`UPDATE`/`DELETE`/`CREATE VIEW`
against without ever touching the live data Module 7's missions rely on. So this project
now also boots a second, **fully isolated** SQLite database — `db/lab.sqlite` — built
from the exact same real schema and seed data as the main app database.

- `GET /api/sql/schema` — real introspection (tables, columns, foreign keys) of the lab database
- `POST /api/sql/execute` — runs **one** real SQL statement against the lab database and
  returns real rows (for SELECT/WITH) or real `changes`/`lastInsertRowid` (for
  INSERT/UPDATE/DELETE/CREATE VIEW/CREATE INDEX/etc.)
- `POST /api/sql/reset` — wipes and reseeds the lab database back to its starting state

For safety, `/api/sql/execute` only accepts a single statement per call and blocks
schema-destroying or environment-level commands (`PRAGMA`, `ATTACH`/`DETACH`, `VACUUM`,
`DROP TABLE`, `ALTER TABLE`, `CREATE TRIGGER`). Everything else — including `SELECT`,
`INSERT`, `UPDATE`, `DELETE`, `CREATE VIEW`, and `CREATE INDEX` — runs for real.

The lab database now includes an expanded, realistic schema beyond Module 7's core
tables: `addresses`, `inventory`, `payments`, `coupons`, `reviews`, `notifications`,
and `audit_logs` — 18 tables in total, matching what Module 8's Database Explorer
lets students inspect.
