# Playwright starter kit

Browser and API tests for the NimbusCart shop in `../backend`, in TypeScript.

```bash
npm --prefix ../backend install
npm install
npx playwright install chromium
npm test
```

The suite starts its own copy of the shop on port 3100 with a new database, so there is nothing to start by hand. To test a shop that is already running, set `BASE_URL`.

| Command | What it does |
|---|---|
| `npm test` | The whole suite |
| `npm run smoke` | Only tests tagged `@smoke` |
| `npm run types` | Type check without opening a browser |
| `npm run report` | Open the last HTML report |

`fixtures.ts` holds the setup: one new customer per worker, pages that start signed in, and an `api` client with an empty cart. `pages/` holds the page objects. Assertions stay in the tests.

`.github/workflows/kits.yml` at the top of the course runs this kit in GitHub Actions: types and smoke first, then four shards, then one merged report. To use it in your own project, copy it and change the folder names.

## Things to try

1. Tag another test `@smoke` and defend the choice.
2. Test the order history page. Create the order through the API.
3. Break something in `../backend/routes/cart.js` and see which tests notice. If none do, write the one that should.
