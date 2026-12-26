# NimbusCart Performance Tests — Case File 11

Real, verified k6 load and stress test scripts for the NimbusCart API (the same
backend built in Case File 07 and extended through Case Files 08-10).

## Requirements
- [k6](https://k6.io) installed (`k6 version` to check)
- The `../backend` project running locally on **http://localhost:3000**

## Scripts

| Script | Type | What it verifies |
|---|---|---|
| `scripts/smoke-test.js` | Smoke test | The API is up and responding (1 VU, 1 iteration) |
| `scripts/login-load-test.js` | Load test | Login stays fast and correct under realistic concurrent traffic (ramps to 5 VUs) |
| `scripts/product-search-load-test.js` | Load test | Product search stays fast under sustained concurrent load (8 VUs, 15s) |
| `scripts/spike-test.js` | Spike test | Search survives a jump from 3 to 80 VUs, and is fast again afterwards |
| `scripts/soak-test.js` | Soak test | Nothing gets worse during 30 minutes of ordinary traffic (`-e DURATION=20s` for a quick try) |
| `scripts/checkout-stress-test.js` | Stress test | The full login → cart → checkout flow degrades **gracefully** (never crashes) well past normal load (ramps to 25 VUs) |

## Run

```bash
k6 run scripts/smoke-test.js
k6 run scripts/login-load-test.js
k6 run scripts/product-search-load-test.js
k6 run scripts/checkout-stress-test.js
k6 run scripts/spike-test.js
k6 run scripts/soak-test.js
```

Each script sets pass/fail **thresholds** (e.g. `p(95)<1000` — 95% of requests
under 1 second) so a run gives a clear, automatic pass/fail signal, not just raw
numbers to eyeball.

## A real bug this project found and fixed

While building and running these scripts against the live backend, the
**login load test** started failing with `500 Internal Server Error` under
concurrency. The real cause: NimbusCart's login issued JWTs using only
second-granularity `iat`/`exp` claims — two logins for the same user within
the same second produced byte-for-byte identical tokens, which then violated
the `sessions.token` UNIQUE constraint on insert.

**Fix applied** (in `backend/routes/auth.js`): every issued token
now includes a random `jti` (JWT ID) claim, guaranteeing uniqueness regardless
of timing. Re-running `login-load-test.js` after the fix: **0% failures.**

This is exactly the kind of concurrency bug that only surfaces under real load
— a textbook example of why performance testing exists as its own discipline,
separate from functional testing.

## A real load-testing gotcha this project surfaced

The **checkout stress test** initially showed a high failure rate that looked
like a second bug — it wasn't. Because all of k6's virtual users run from a
single machine (one IP address), they collide with the API's per-IP rate
limiter on `/api/auth/login` far sooner than real, geographically-distributed
production traffic would. The fix wasn't to hide this — it was to write the
test correctly: a stress test should assert the server **never crashes (5xx)**
under pressure, not that every request succeeds. A clean `429 Too Many
Requests` under intentional stress is the rate limiter working exactly as
designed. See the comments in `checkout-stress-test.js` for the full
explanation.

## A threshold that could not fail

The first version of the stress test put its safety threshold on the tag `check`, a name k6 already
uses itself. The threshold matched no data, reported `rate=0.00%` with a green tick, and would have
passed while the server returned nothing but 500s. The tag is now called `guard`.

Before you trust any test, make it fail once on purpose.
