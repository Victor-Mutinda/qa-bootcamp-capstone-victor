# QA Bootcamp Week 2 Starter

This is the starting point for Week 2 of the QA bootcamp. During the week you will use it to practise:

- TypeScript
- Playwright (UI testing)
- Postman (API testing)
- The Toolshop REST API

The repo includes a Playwright suite for a home-page smoke check, exact-name product search, API price filtering, and combined UI search/category/price filtering.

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

### Run the tests

From the repository root, run these three commands:

```bash
npm ci
npx playwright install chromium
npm test
```

The UI tests run in Chromium. They use the public Toolshop site and API, so an internet connection and availability of those services are required. No local `.env` file is required for the default URLs.

### Coverage

The suite currently contains five automated tests:

| Test file | Coverage |
| --- | --- |
| [tests/smoke.spec.ts](./tests/smoke.spec.ts) | The home page responds successfully; this does not verify page content or rendering. |
| [tests/TS-001-ui.spec.ts](./tests/TS-001-ui.spec.ts) | Searches the UI for `Combination Pliers` and verifies the first visible result has that exact name. |
| [tests/TS-001-api.spec.ts](./tests/TS-001-api.spec.ts) | Searches the API for `Combination Pliers` and verifies an exact-name match is present. This is a separate API check, not a comparison with the UI result. |
| [tests/TS-004.spec.ts](./tests/TS-004.spec.ts) | Verifies the API returns products within the inclusive 5–15 price range. |
| [tests/TS-007.spec.ts](./tests/TS-007.spec.ts) | Combines a `Hammer` UI search, category filter, and 5–15 price range; verifies displayed names and prices and checks each result's category through the API. |

This is a focused suite, not full product coverage. It does not currently test partial/case/whitespace search variations, standalone category filtering, brand filtering, sorting, performance, load, mobile or accessibility behavior, or a full UI/API result comparison. The related scenario-by-scenario execution status is in [docs/test-plan.md](./docs/test-plan.md).

### Known defects and expected failures

No confirmed application defects or expected-failing tests are currently documented. The current five-test suite passed when run during this update. Coverage gaps listed above are untested areas, not known defects; see [docs/defects.md](./docs/defects.md) for the defect assessment.

The reusable search page object is in [page/productPage.ts](./page/productPage.ts). It contains accessible locators and actions used by the search and filtering UI tests.

## Environment variables

- `TOOLSHOP_URL` sets the Playwright website base URL. It defaults to `https://practicesoftwaretesting.com`.
- `TOOLSHOP_API_URL` sets the API base URL used by `npm run check` and the TS-001 API test. The TS-001 API test defaults to `https://api.practicesoftwaretesting.com` if the variable is unset.

The exact-name search tests depend on `Combination Pliers` being available in the Toolshop catalogue. The tests access the public site and API, so an internet connection and availability of those services are required.

## Playwright GitHub Actions workflow

The workflow in `.github/workflows/playwright.yml` runs for pushes and pull requests targeting the `main` branch. It checks out the repository, sets up the latest Node.js LTS, installs dependencies with `npm ci`, installs Chromium and its system dependencies, and runs the Playwright tests while generating an HTML report.

The workflow uploads the HTML report as the `playwright-report` artifact even if a test fails. The artifact is retained for seven days; if no report is produced, the upload step ignores the missing files.
