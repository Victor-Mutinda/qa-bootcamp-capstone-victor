# QA Bootcamp Week 2 Starter

This is the starting point for Week 2 of the QA bootcamp. During the week you will use it to practise:

- TypeScript
- Playwright (UI testing)
- Postman (API testing)
- The Toolshop REST API

The repo includes a Playwright smoke test that checks the Toolshop home page is reachable.

## Prerequisites

Install these before you start:

- [Node.js](https://nodejs.org/) (the current LTS version)
- [Git](https://git-scm.com/)
- [VS Code](https://code.visualstudio.com/)

## Getting started

Follow these steps in a terminal. They use the repository's lockfile so everyone installs the same dependency versions.

1. Clone the repository and enter its folder:

   ```bash
   git clone https://github.com/Victor-Mutinda/qa-bootcamp-capstone-victor.git
   cd qa-bootcamp-capstone-victor
   ```

   If you are working from your own fork, use its clone URL instead.

2. Install dependencies:

   ```bash
   npm ci
   ```

3. Install Playwright's Chromium browser:

   ```bash
   npx playwright install chromium
   ```

   On Linux, if Playwright reports missing system libraries, install them with `npx playwright install --with-deps chromium`.

4. Create your local environment file from the template:

   ```powershell
   # Windows PowerShell
   Copy-Item .env.example .env
   ```

   On macOS, Linux, or Git Bash, use `cp .env.example .env`. The provided settings point to the public Toolshop site and API. Only change them if you have been given different URLs.

5. Check the API connection:

   ```bash
   npm run check
   ```

   This makes an unauthenticated GET request to the API's `/products` endpoint. A successful setup prints HTTP status `200` and ends with `PASS`.

6. Run the tests as described in [Tests](#tests).

> **Warning:** never commit `.env`. It is where your own settings and, later in the course, your secrets (keys, tokens, passwords) live. It is listed in `.gitignore` so Git ignores it. Do not remove it from there.

## Folders

| Folder     | What it is for |
|------------|----------------|
| `page/`    | Page objects that keep Toolshop locators and reusable UI actions separate from test cases. |
| `tests/`   | Playwright UI and API tests. |
| `scripts/` | Helper scripts. `check.ts` checks your setup and is run by `npm run check`. |

## Scripts

- `npm run check`: checks your `.env` and that you can reach the Toolshop API.
- `npm test`: runs the complete Playwright test suite in `tests/`.
- `npx tsc --noEmit`: type-checks the TypeScript files without emitting build output.

## Tests

All tests use Playwright and can be run together with `npm test` or individually with the commands below. The UI tests use the Chromium project configured in [playwright.config.ts](./playwright.config.ts).

| Test file | What it checks |
| --- | --- |
| [tests/smoke.spec.ts](./tests/smoke.spec.ts) | The Toolshop home page responds successfully. It checks the HTTP response, not page content or visual rendering. |
| [tests/TS-001-ui.spec.ts](./tests/TS-001-ui.spec.ts) | Searches for `Combination Pliers` in the UI and checks that a visible result has that exact name. |
| [tests/TS-001-api.spec.ts](./tests/TS-001-api.spec.ts) | Searches the API for `Combination Pliers` and checks for a product with that exact name. |
| [tests/TS-004.spec.ts](./tests/TS-004.spec.ts) | Checks that API products returned for the price range 5–15 are within that range. |
| [tests/TS-007.spec.ts](./tests/TS-007.spec.ts) | Combines a `Hammer` search, category filter, and 5–15 price range, then verifies result names, prices, and product categories. |

### Run all tests

Run the full suite:

```bash
npm test
```

For readable output in the terminal, run:

```bash
npx playwright test --reporter=line
```

### Run one test

Run an individual test file with `npx playwright test <test-file> --reporter=line`, for example:

```bash
npx playwright test tests/TS-001-ui.spec.ts --reporter=line
npx playwright test tests/TS-001-api.spec.ts --reporter=line
npx playwright test tests/TS-004.spec.ts --reporter=line
npx playwright test tests/TS-007.spec.ts --reporter=line
npx playwright test tests/smoke.spec.ts --reporter=line
```

### Type-check the project

After running the tests, check TypeScript compilation:

```bash
npx tsc --noEmit
```

The reusable search page object is in [page/productPage.ts](./page/productPage.ts). It contains accessible locators and actions used by the search and filtering UI tests.

## Environment variables

- `TOOLSHOP_URL` sets the Playwright website base URL. It defaults to `https://practicesoftwaretesting.com`.
- `TOOLSHOP_API_URL` sets the API base URL used by `npm run check` and the TS-001 API test. The TS-001 API test defaults to `https://api.practicesoftwaretesting.com` if the variable is unset.

The exact-name search tests depend on `Combination Pliers` being available in the Toolshop catalogue. The tests access the public site and API, so an internet connection and availability of those services are required.

## Playwright GitHub Actions workflow

The workflow in `.github/workflows/playwright.yml` runs for pushes and pull requests targeting the `main` branch. It checks out the repository, sets up the latest Node.js LTS, installs dependencies with `npm ci`, installs Chromium and its system dependencies, and runs the Playwright tests while generating an HTML report.

The workflow uploads the HTML report as the `playwright-report` artifact even if a test fails. The artifact is retained for seven days; if no report is produced, the upload step ignores the missing files.
