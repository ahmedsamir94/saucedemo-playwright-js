# SauceDemo end-to-end tests with Playwright

[![Tests](https://github.com/ahmedsamir94/saucedemo-playwright-js/actions/workflows/tests.yml/badge.svg)](https://github.com/ahmedsamir94/saucedemo-playwright-js/actions/workflows/tests.yml)

End-to-end test automation for [SauceDemo](https://www.saucedemo.com), the public practice shop of Sauce Labs. Written with Playwright Test in JavaScript.

## Summary

The suite has 38 written test cases. They cover every page and feature of the shop I could find: sign-in, catalogue, cart, checkout, the PDF receipt, menu, footer, the Dynamic Catalog pages, the six demo users, accessibility and a phone screen. The [coverage map](docs/TEST_DESIGN.md#4-coverage-map) lists each feature next to its case.

Data tables turn one test body into one test per row, so the 38 cases produce more than 300 test runs on Chromium, Firefox, WebKit and an iPhone screen. A full run takes under two minutes on my laptop because everything runs in parallel.

Testing found 16 defects. Each one is proved by a test and written up in the [defect report](docs/DEFECT_REPORT.md). The three I would fix first:

- the item total is printed as `$57.980000000000004` for some baskets
- the cart of one user is shown to the next user on the same browser
- the cart icon cannot be reached with the keyboard, so a keyboard user cannot buy

A script compares the written cases with the tests and fails the build when they disagree.

## Run it

Requires Node.js 24, the version in `.nvmrc`. Older versions were not tested.

```bash
npm ci
npx playwright install
npm test
```

Then open the report with `npm run report`. Nothing else needs to be set up. To change a default, copy `.env.example` to `.env`.

| Command                               | What it does                                             |
| ------------------------------------- | -------------------------------------------------------- |
| `npm test`                            | Every test, on all browsers and the phone, in parallel   |
| `npm run test:smoke`                  | The smoke suite only                                     |
| `npm run test:chromium`               | Every test on Chromium only                              |
| `npm run test:headed`                 | Chromium with the browser visible, one test at a time    |
| `npm run test:ui`                     | Playwright's UI mode, to pick and watch tests            |
| `npm run test:defects`                | Only the tests that prove known defects                  |
| `npx playwright test -g "TC-CART-03"` | One case, by its number                                  |
| `npm run report`                      | Opens the HTML report of the last run                    |
| `npm run check`                       | Lint, formatting, type check and traceability check      |
| `npm run report:execution`            | Writes `docs/EXECUTION_REPORT.md` from the last full run |

In VS Code, install the recommended extensions when asked. The Playwright extension lists every test by its case number in the Testing panel and runs any of them with a click.

## Documents

| Document                                     | Content                                                                                                   |
| -------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| [Test design](docs/TEST_DESIGN.md)           | Scope, coverage map, risks, test strategy, test case description, rationale                               |
| [Test cases](docs/TEST_CASES.md)             | The 38 cases with preconditions, data, steps and expected results                                         |
| [Traceability](docs/TRACEABILITY.md)         | Generated from the code: every case and its tests                                                         |
| [Defect report](docs/DEFECT_REPORT.md)       | The 16 defects with steps, expected and actual results, and a screenshot where the defect shows on screen |
| [Execution report](docs/EXECUTION_REPORT.md) | Generated: the last full run in numbers                                                                   |

## Project layout

| Path                          | What it holds                                                                      |
| ----------------------------- | ---------------------------------------------------------------------------------- |
| `tests/`                      | The tests, one folder per area. Every test title starts with its case number       |
| `src/pages/`                  | One page object per page, plus the header, menu and footer                         |
| `src/fixtures/test.js`        | Page objects, sign-in, the cart shortcut, and the helper that marks a known defect |
| `src/data/`                   | Users, products, baskets, customers, messages, addresses and defects               |
| `src/utils/`                  | Money, session, PDF reading, keyboard and the accessibility scan                   |
| `scripts/`                    | The traceability check and the execution report                                    |
| `.github/workflows/tests.yml` | The pipeline                                                                       |
| `playwright.config.js`        | Browsers, phone, parallel runs, reports and timeouts                               |

## How it is built

- Checks are in `tests/`, locators and page actions in `src/pages`, shared test data in `src/data`, and sign-in and cart setup in `src/fixtures/test.js`.
- In the longer cases each written step is a named step in the test and in the report, so the test reads like its case in `TEST_CASES.md`.
- Locators use the shop's `data-test` names wherever one exists, so a layout change does not break them.
- Data tables drive the tests: wrong sign-ins, protected pages, products, sort options, baskets and customers. One test body runs for every row.
- A test asks for what it needs, for example `cartWith` or `checkoutInfoPage`, and gets it ready. Most tests start signed in by setting the shop's session cookie, which keeps them fast and independent. The real sign-in and add-to-cart flows have their own cases.
- A test that proves a defect checks the correct behaviour and calls `expectDefect()` right before the one assertion the defect breaks. Everything before that line must pass. The test turns red when the defect is fixed.
- There are no fixed pauses. A lint rule forbids `waitForTimeout`, and the tests that depend on time take over the page clock.
- Expected amounts are calculated in whole cents. All 63 possible baskets are checked.
- The JavaScript is type checked: files start with `// @ts-check`, page objects carry JSDoc types, and `npm run typecheck` runs the TypeScript compiler over them. There is no TypeScript to write and no build step.

## Pipeline

Every push to `main` runs `.github/workflows/tests.yml`:

1. Lint, formatting, type check and traceability check.
2. The tests in four parallel shards, on all browsers and the phone.
3. One merged HTML report, kept as a build artifact for 14 days.

## Defects found

| Defect                                                                                                                                                                                      | In short                                                                       |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| [DEF-01](docs/DEFECT_REPORT.md#def-01-the-item-total-shows-rounding-noise)                                                                                                                  | Item total printed with rounding noise in 18 of 63 baskets                     |
| [DEF-02](docs/DEFECT_REPORT.md#def-02-the-cart-is-kept-after-logout-and-shown-to-the-next-user)                                                                                             | The cart is kept after logout and shown to the next user                       |
| [DEF-03](docs/DEFECT_REPORT.md#def-03-an-empty-cart-can-be-checked-out)                                                                                                                     | An empty cart can be checked out                                               |
| [DEF-04](docs/DEFECT_REPORT.md#def-04-a-blank-space-is-accepted-as-name-and-postal-code)                                                                                                    | A blank space passes as name and postal code                                   |
| [DEF-05](docs/DEFECT_REPORT.md#def-05-reset-app-state-leaves-remove-buttons-on-the-page)                                                                                                    | Reset App State leaves Remove buttons                                          |
| [DEF-06](docs/DEFECT_REPORT.md#def-06-a-product-that-does-not-exist-can-be-added-to-the-cart)                                                                                               | A product that does not exist can be added                                     |
| DEF-07 to DEF-10                                                                                                                                                                            | The faulty demo users, caught by the same checks that pass for `standard_user` |
| [DEF-11](docs/DEFECT_REPORT.md#def-11-the-checkout-overview-opens-without-the-customer-details)                                                                                             | The overview opens without customer details                                    |
| [DEF-12](docs/DEFECT_REPORT.md#def-12-pressing-enter-in-the-checkout-form-cancels-the-checkout)                                                                                             | Enter in the checkout form cancels the checkout                                |
| [DEF-13](docs/DEFECT_REPORT.md#def-13-the-cart-icon-cannot-be-reached-with-the-keyboard)                                                                                                    | The cart icon cannot be reached with the keyboard                              |
| [DEF-14](docs/DEFECT_REPORT.md#def-14-lazy-load-the-loading-text-fails-colour-contrast) and [DEF-15](docs/DEFECT_REPORT.md#def-15-slider-the-dots-are-smaller-than-the-minimum-target-size) | Two WCAG 2.2 AA failures on the Dynamic Catalog pages                          |
| [DEF-16](docs/DEFECT_REPORT.md#def-16-the-pdf-receipt-prints-an-arabic-name-as-unreadable-characters)                                                                                       | The PDF receipt prints an Arabic name as unreadable characters                 |

## Prepared work and live coding

The test design, the test cases, the framework and 36 of the 38 cases were prepared before the recording. In the recording I write the remaining two cases live, following their written steps: TC-CHK-01 (complete purchase) and TC-AUTH-02 (wrong sign-ins, data-driven, with one row added live). The commit history shows them as the last commits.

## Author

Ahmed Samir Moharam, QA lead. LinkedIn: [ahmedmoharam94](https://www.linkedin.com/in/ahmedmoharam94)
