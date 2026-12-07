# Playwright E2E & API Test Suite

Automated UI, REST API, and hybrid test suite built with [Playwright](https://playwright.dev/) and TypeScript against the Toolshop storefront (`https://practicesoftwaretesting.com`).

## Project Structure

```text
.
├── .github/
│   └── workflows/
│       └── playwright.yml      # GitHub Actions CI workflow (Chromium)
├── fixtures/
│   └── testFixtures.ts         # Custom Playwright fixtures injecting Page Objects
├── pages/
│   ├── BasePage.ts             # Abstract base page with shared navigation & header locators
│   ├── HomePage.ts             # Catalog browsing and search
│   ├── ProductDetailPage.ts    # Product details, quantity controls, and add-to-cart
│   └── CartPage.ts             # Cart line items, quantities, and totals
├── tests/
│   ├── api/
│   │   ├── catalog.spec.ts     # Catalog, categories, brands, and auth API tests
│   │   └── cart.spec.ts        # Cart creation and item lifecycle API tests
│   ├── home.spec.ts            # Home page and search E2E tests
│   ├── product-detail.spec.ts  # Product detail E2E tests
│   ├── cart.spec.ts            # Shopping cart E2E tests
│   └── hybrid-cart.spec.ts     # API-seeded cart state verified in the UI
├── AGENTS.md                   # Locator, assertion, and test isolation standards
├── playwright.config.ts        # Playwright configuration and browser projects
├── tsconfig.json               # TypeScript compiler configuration
└── package.json                # Dependencies and npm scripts
```

## Architecture

### Page Object Model (`pages/`)
Low-level locators and UI interactions are encapsulated in Page Object classes under `pages/`. `BasePage` defines shared header elements (brand logo, cart link, cart badge) and navigation helpers, which are inherited by `HomePage`, `ProductDetailPage`, and `CartPage`.

### Custom Fixtures (`fixtures/testFixtures.ts`)
`fixtures/testFixtures.ts` extends `@playwright/test` to inject `homePage`, `productDetailPage`, and `cartPage` directly into test functions, keeping spec files concise and declarative.

### Test Layers (`tests/`)
- **UI E2E (`tests/*.spec.ts`)**: End-to-end browser flows using the Page Object fixtures.
- **REST API (`tests/api/*.spec.ts`)**: Direct HTTP tests using Playwright's `request` (`APIRequestContext`) for catalog, authentication, and cart endpoints.
- **Hybrid (`tests/hybrid-cart.spec.ts`)**: Seeds backend cart state via API requests and verifies rendering and totals in the browser without UI setup steps.

## Configuration

Key defaults in `playwright.config.ts`:
- **Base URL:** `https://practicesoftwaretesting.com`
- **Test ID Attribute:** `data-test` (used by `getByTestId`)
- **Parallelism:** `fullyParallel: true` (`workers: 1` and `retries: 2` on CI)
- **Browsers:** `chromium`, `firefox`, and `webkit`
- **Failure Artifacts:** HTML reporter (`playwright-report/`), with traces, screenshots, and videos retained on failure

See [AGENTS.md](./AGENTS.md) for locator hierarchy, web-first assertion rules, and isolation standards used across the codebase.

## Usage

### Setup

```bash
npm install
npx playwright install
```

### Running Tests

```bash
# Run the full suite across all configured browsers
npm test

# Run in headed mode
npm run test:headed

# Open Playwright UI mode
npm run test:ui

# Run a single browser project
npx playwright test --project=chromium

# Run only API tests
npx playwright test tests/api

# View the HTML test report
npm run test:report
```

## CI/CD

GitHub Actions (`.github/workflows/playwright.yml`) runs on pushes and pull requests to `main` and `master`:
1. Installs dependencies (`npm ci`) and Chromium (`npx playwright install --with-deps chromium`).
2. Executes `npx playwright test --project=chromium`.
3. Uploads the generated `playwright-report/` as a workflow artifact (7-day retention).
