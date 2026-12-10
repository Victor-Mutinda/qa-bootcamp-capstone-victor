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

## Setup

Run these steps in order from a terminal.

1. Clone the repo and open the folder:

   ```bash
   git clone <repo-url>
   cd qa-bootcamp-week2-starter
   ```

2. Install the dependencies:

   ```bash
   npm install
   ```

3. Install the Chromium browser for Playwright:

   ```bash
   npx playwright install chromium
   ```

4. Copy `.env.example` to `.env`:

   ```bash
   cp .env.example .env
   ```

   `.env` already contains the Toolshop website URL (`TOOLSHOP_URL`) and the Toolshop API URL (`TOOLSHOP_API_URL`). Only change them if your trainer gives you different URLs.

5. Check that your setup works:

   ```bash
   npm run check
   ```

   This sends a GET request to the Toolshop API's `/products` endpoint (no login needed). If everything is set up correctly, it prints your Node version, the HTTP status (200), the number of products, and a last line that says `PASS`.

> **Warning:** never commit `.env`. It is where your own settings and, later in the course, your secrets (keys, tokens, passwords) live. It is listed in `.gitignore` so Git ignores it. Do not remove it from there.

## Folders

| Folder     | What it is for |
|------------|----------------|
| `page/`    | Page objects that keep Toolshop locators and reusable UI actions separate from test cases. |
| `tests/`   | Playwright tests, including the smoke test and TS-007 product-filter scenario. |
| `scripts/` | Helper scripts. `check.ts` checks your setup and is run by `npm run check`. |

## Scripts

- `npm run check`: checks your `.env` and that you can reach the Toolshop API.
- `npm test`: runs the Playwright tests in `tests/`.

## Playwright smoke test

The test in `tests/smoke.spec.ts` navigates to the site root (`/`) and passes when the response is successful (HTTP 2xx). It checks that the home page endpoint responds successfully; it does not check page content or visual rendering.

Playwright uses `TOOLSHOP_URL` as its base URL when set, and otherwise defaults to `https://practicesoftwaretesting.com`. Set `TOOLSHOP_URL` in your `.env` file if you need to use a different site URL.

## TS-004: Filter products by a price range

`tests/TS-004.spec.ts` is an API test for the Toolshop products endpoint. It requests products between prices 5 and 15 and verifies that the response is successful, contains at least one product, and that every returned price is within the inclusive range.

Run TS-004 independently with:

```bash
npx playwright test tests/TS-004.spec.ts --reporter=line
```

## TS-007: Combine product search, category and price filters

`tests/TS-007.spec.ts` verifies that Toolshop applies all selected product filters together. The test:

- Searches for `Hammer`.
- Selects the `Hammer` category.
- Sets the inclusive price range to 5–15.
- Verifies that at least one result is returned, every product name contains `Hammer`, and every price is within the selected range.
- Opens each returned product's detail page and verifies its accessible category badge is `Hammer`. Product cards do not display category information, so this check uses the product-detail UI rather than assuming the selected checkbox proves the result category.

Run TS-007 independently with:

```bash
npx playwright test tests/TS-007.spec.ts --reporter=line
```

The reusable page object is in `page/productPage.ts`. It uses accessible role-based locators for the search controls, category checkbox, price-slider handles, and product-detail category badge. The price range is set with keyboard controls and web-first assertions of the slider's ARIA values; no fixed waits are used.

## Playwright GitHub Actions workflow

The workflow in `.github/workflows/playwright.yml` runs for pushes and pull requests targeting the `main` branch. It checks out the repository, sets up the latest Node.js LTS, installs dependencies with `npm ci`, installs Chromium and its system dependencies, and runs the Playwright tests while generating an HTML report.

The workflow uploads the HTML report as the `playwright-report` artifact even if a test fails. The artifact is retained for seven days; if no report is produced, the upload step ignores the missing files.
