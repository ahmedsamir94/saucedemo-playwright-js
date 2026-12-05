# Test design: the SauceDemo online shop

| Item           | Value                                                                                                                                                 |
| -------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| Application    | SauceDemo (Swag Labs), the public practice shop of Sauce Labs, <https://www.saucedemo.com>                                                            |
| Version tested | The live site as it behaved on 5 December 2026                                                                                                        |
| Tool           | Playwright Test 1.65, JavaScript                                                                                                                      |
| Author         | Ahmed Samir Moharam                                                                                                                                   |
| Documents      | This design, [Test cases](TEST_CASES.md), [Traceability](TRACEABILITY.md), [Defect report](DEFECT_REPORT.md), [Execution report](EXECUTION_REPORT.md) |

The document has three parts.

| Part                  | What it answers                                    | Sections                                                                                                                                                                                                 |
| --------------------- | -------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Test case description | What is tested, and what is left out               | [2. Application under test](#2-application-under-test), [3. Scope](#3-scope), [4. Coverage map](#4-coverage-map), [7. Test case description](#7-test-case-description)                                   |
| Test strategy         | How it is tested                                   | [6. Test strategy](#6-test-strategy)                                                                                                                                                                     |
| Rationale             | Why these tests, and why in this order of priority | [1. Purpose and business objective](#1-purpose-and-business-objective), [5. Risks and priorities](#5-risks-and-priorities), [8. Automation approach and rationale](#8-automation-approach-and-rationale) |

## 1. Purpose and business objective

The suite checks that a customer can sign in, find a product, pay the right amount and finish the order. Its result answers one question: can this build of the shop be released?

Quality goals, in order:

1. Money is right. Every amount is exact to the cent and printed as money.
2. The purchase path works for every kind of customer: on three browsers, on a phone, with the keyboard alone.
3. The shop is private. Pages need a signed-in user, and one customer never sees another customer's cart.
4. What is shown is true. Names, prices, pictures, messages and the receipt match the price list and the order.

## 2. Application under test

I chose SauceDemo for five reasons:

- It has a complete purchase flow in seven pages: sign-in, catalogue, product page, cart, two checkout steps and a confirmation.
- Almost every control carries a stable `data-test` name, so tests do not depend on the layout.
- It ships demo users that break on purpose. They act as faulty builds and show whether the suite catches defects.
- Its newer parts (the Dynamic Catalog pages and the PDF receipt) need waiting, timers and file checks, which is where weak automation breaks.
- It is public and free, so anyone can run this suite.

What matters about how it works, found by exploring it:

| Fact                                                                                                            | Consequence for the tests                                                                 |
| --------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| The shop runs in the browser and has no API of its own. The only network calls go to an error-reporting service | No API layer. Everything is tested through the pages                                      |
| Sign-in is a cookie named `session-username`, valid for ten minutes                                             | Tests that are not about sign-in set the cookie and start on the page they test           |
| The cart is a list of product numbers in browser storage (`cart-contents`)                                      | Tests that are not about adding products fill the cart in one step                        |
| Tax is 8 % of the item total                                                                                    | Expected amounts are worked out in cents from the price list                              |
| Every shop page answers with HTTP status 404, then the app draws it                                             | Tests wait for page content, never for the status (see Observations in the defect report) |
| The address changes a moment before the new page is drawn                                                       | After a click that changes page, tests wait for an element that only the new page has     |

## 3. Scope

### In scope

| Area                        | What is tested                                                                                                                                                                    |
| --------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Sign-in and session         | Valid and wrong sign-ins, error messages, access control of all nine pages behind the sign-in, logout, session expiry                                                             |
| Catalogue and product pages | Content against the price list, images, sorting, links, unknown product numbers                                                                                                   |
| Cart                        | Adding, removing, counting, order of lines, reload, Continue Shopping, privacy between users                                                                                      |
| Checkout                    | Required fields, real-world names and postal codes, blank input, both Cancel buttons, the Enter key, the order of the steps, every amount for all 63 possible baskets, completion |
| PDF receipt                 | File name, order date, customer, products and amounts, for five customers                                                                                                         |
| Menu and footer             | Every menu entry, Reset App State, social links, copyright line                                                                                                                   |
| Dynamic Catalog             | Spinner, Lazy Load and Slider pages                                                                                                                                               |
| Demo users                  | All six users, the faulty ones as defect detection                                                                                                                                |
| Accessibility               | WCAG 2.2 level A and AA scan of all ten page types, purchase with the keyboard only                                                                                               |
| Devices                     | Chromium, Firefox and WebKit on a desktop screen, and an iPhone 15 screen                                                                                                         |
| Speed                       | Time from Login to the catalogue, against a budget                                                                                                                                |

### Out of scope, and why

| Item                                        | Reason                                                                                                                                                                                                       |
| ------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| API tests                                   | The shop has no API. All of its data lives in the page                                                                                                                                                       |
| Load and stress tests                       | It is a public demo site that is not ours to load. A load test needs a system we own                                                                                                                         |
| Screenshot comparison                       | Screenshots differ between macOS and Linux, so this needs one fixed environment such as Docker. The visual defects of `visual_user` are caught through prices and image files instead. Listed as a next step |
| Attacks such as script injection            | There is no server to attack. The sign-in tests include wrong, empty and changed values                                                                                                                      |
| The sites behind About and the social links | The tests check where the links point, not the third-party sites                                                                                                                                             |
| The help text on the sign-in page           | It lists the demo users and their password. It is a demo aid, not a shop feature                                                                                                                             |
| Payment and delivery                        | No payment takes place. The fixed texts (`SauceCard #31337`, `Free Pony Express Delivery!`) are checked as text                                                                                              |

## 4. Coverage map

Every feature I found while exploring the shop, and the case that covers it. A feature without a case is listed with the reason.

| Area                 | Feature                                                                | Covered by                                                               |
| -------------------- | ---------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| Sign-in page         | Sign in with the Login button                                          | TC-AUTH-01                                                               |
|                      | Sign in with the Enter key                                             | TC-AUTH-01                                                               |
|                      | Password hidden while typing                                           | TC-AUTH-01                                                               |
|                      | Messages for empty, wrong, unknown, locked-out and changed credentials | TC-AUTH-02                                                               |
|                      | Closing the error message                                              | TC-AUTH-05                                                               |
|                      | Help text with the demo users                                          | Out of scope, section 3                                                  |
| Session              | All nine pages behind the sign-in need a signed-in user                | TC-AUTH-03                                                               |
|                      | Logout, then Back and the direct address                               | TC-AUTH-04                                                               |
|                      | Session expiry                                                         | TC-AUTH-04                                                               |
|                      | Cart not passed on to the next user                                    | TC-CART-06                                                               |
| Catalogue            | Six products with name, description, price and button                  | TC-CAT-01                                                                |
|                      | Images                                                                 | TC-CAT-04                                                                |
|                      | Sort list, its default and four options                                | TC-CAT-02                                                                |
|                      | Open a product from its name or its image                              | TC-CAT-03                                                                |
|                      | Add to cart and Remove                                                 | TC-CART-01, TC-CART-03                                                   |
| Product page         | Name, description, price and image                                     | TC-CAT-03                                                                |
|                      | Add to cart and Remove                                                 | TC-CART-04                                                               |
|                      | Back to products                                                       | TC-CAT-03, TC-CART-04                                                    |
|                      | Unknown product number                                                 | TC-CAT-07                                                                |
| Header and menu      | Cart icon and badge                                                    | TC-CART-01, TC-CART-02, TC-CART-03                                       |
|                      | Cart icon with the keyboard                                            | TC-ACC-02                                                                |
|                      | Open and close the menu, All Items, About                              | TC-NAV-01                                                                |
|                      | Dynamic Catalog entries                                                | TC-NAV-01, TC-CAT-05                                                     |
|                      | Logout                                                                 | TC-AUTH-04                                                               |
|                      | Reset App State                                                        | TC-NAV-02                                                                |
| Cart page            | Lines with quantity, name, description and price                       | TC-CART-01, TC-CART-02                                                   |
|                      | Remove                                                                 | TC-CART-03                                                               |
|                      | Link from a line to its product                                        | TC-CART-04                                                               |
|                      | Reload and Continue Shopping                                           | TC-CART-05                                                               |
|                      | Checkout with an empty cart                                            | TC-CHK-07                                                                |
| Checkout information | Required fields and their messages                                     | TC-CHK-04                                                                |
|                      | Closing the error message                                              | TC-CHK-04                                                                |
|                      | Values made of spaces                                                  | TC-CHK-05                                                                |
|                      | Real names and postal codes from several countries                     | TC-CHK-09                                                                |
|                      | The Enter key                                                          | TC-CHK-11                                                                |
|                      | Cancel                                                                 | TC-CHK-06                                                                |
| Checkout overview    | Lines, payment and delivery texts                                      | TC-CHK-01                                                                |
|                      | Item total, tax and total                                              | TC-CHK-02, TC-CHK-03                                                     |
|                      | Cancel                                                                 | TC-CHK-06                                                                |
|                      | Opened by its address without customer details                         | TC-CHK-10                                                                |
|                      | Finish                                                                 | TC-CHK-01                                                                |
| Checkout complete    | Thank-you message, empty cart, Back Home                               | TC-CHK-01                                                                |
|                      | PDF receipt: file name, date, customer, products, amounts              | TC-CHK-08                                                                |
| Dynamic Catalog      | Spinner                                                                | TC-CAT-05                                                                |
|                      | Lazy Load                                                              | TC-CAT-05                                                                |
|                      | Slider dots and timer                                                  | TC-CAT-06                                                                |
| Footer               | Social links                                                           | TC-NAV-03                                                                |
|                      | Copyright line                                                         | TC-NAV-03                                                                |
| Users                | `standard_user`                                                        | Most cases                                                               |
|                      | `locked_out_user`                                                      | TC-AUTH-02                                                               |
|                      | `performance_glitch_user`                                              | TC-USR-01, TC-USR-03, TC-CART-06                                         |
|                      | `problem_user`, `error_user`, `visual_user`                            | TC-USR-02                                                                |
| Quality              | Three browser engines                                                  | Every case runs on Chromium, Firefox and WebKit unless it says otherwise |
|                      | Phone screen                                                           | TC-MOB-01 and the smoke suite                                            |
|                      | WCAG 2.2 A and AA scan                                                 | TC-ACC-01                                                                |
|                      | Keyboard only                                                          | TC-ACC-02                                                                |
|                      | Sign-in speed                                                          | TC-USR-03                                                                |

## 5. Risks and priorities

Impact is what a customer or the business loses. Likelihood is my estimate from how the shop is built.

| Risk                                                           | Impact | Likelihood | Covered by                                 |
| -------------------------------------------------------------- | ------ | ---------- | ------------------------------------------ |
| A wrong amount is shown or charged                             | High   | Medium     | TC-CHK-02, TC-CHK-03, TC-CHK-08            |
| A customer cannot finish a purchase                            | High   | Medium     | TC-CHK-01, TC-USR-01, TC-MOB-01, TC-ACC-02 |
| Shop pages open without sign-in                                | High   | Low        | TC-AUTH-03, TC-AUTH-04                     |
| One customer sees another customer's cart                      | High   | Medium     | TC-CART-06                                 |
| A wrong name, price or picture is shown                        | Medium | Medium     | TC-CAT-01 to TC-CAT-04, TC-USR-02          |
| Checkout accepts missing or bad customer data                  | Medium | Medium     | TC-CHK-04, TC-CHK-05, TC-CHK-09, TC-CHK-10 |
| The cart loses or invents products                             | Medium | Medium     | TC-CART-01 to TC-CART-05, TC-CAT-07        |
| The receipt differs from the order                             | Medium | Medium     | TC-CHK-08                                  |
| People who use a keyboard or need contrast cannot use the shop | High   | Medium     | TC-ACC-01, TC-ACC-02                       |
| Pages are slow                                                 | Medium | Low        | TC-USR-03                                  |

The priority of a case says how early it runs and how fast a failure must be looked at:

| Priority | Meaning                                                                                                                 | Cases |
| -------- | ----------------------------------------------------------------------------------------------------------------------- | ----- |
| P1       | The main path: sign-in, catalogue, cart, checkout and its amounts. Holds the smoke suite and must pass before a release | 20    |
| P2       | Depth on the main path: more inputs, more pages, the demo users                                                         | 12    |
| P3       | Checks outside the main path: accessibility, the phone, the receipt and the Dynamic Catalog                             | 6     |

A defect has its own severity rating in the defect report, whatever the priority of the case that found it. For example, the keyboard defect DEF-13 is found by a P3 case and rated High.

## 6. Test strategy

### Kinds of test

All tests are end-to-end tests through a real browser. The shop has no API below its pages, and I tested it as a black box. They cover:

- functional tests, positive and negative
- security: access control, session end, privacy between users
- data comparison against the price list and the PDF receipt
- accessibility: an automated WCAG scan and a keyboard-only path
- responsive behaviour on a phone screen
- a speed budget
- defect detection with the faulty demo users

### Design techniques

| Technique           | Where it is used                                                                                                                           |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| Equivalence classes | Wrong sign-ins (TC-AUTH-02), the two healthy users (TC-USR-01), sort options (TC-CAT-02), real-world customer names (TC-CHK-09, TC-CHK-08) |
| Boundary values     | From an empty to a full cart (TC-CART-02), the tax closest to half a cent (TC-CHK-02), a value of one space (TC-CHK-05)                    |
| Decision tables     | Wrong sign-ins (TC-AUTH-02), missing checkout fields (TC-CHK-04), protected pages (TC-AUTH-03)                                             |
| State transitions   | Cart add and remove (TC-CART-03, TC-CART-04), session end (TC-AUTH-04), Reset App State (TC-NAV-02), the slider (TC-CAT-06)                |
| Use cases           | The purchase path (TC-CHK-01, TC-USR-01, TC-MOB-01, TC-ACC-02)                                                                             |
| Error guessing      | Unknown product number, empty cart, the Enter key, the overview opened by address                                                          |
| Full combination    | All 63 baskets of one to six products (TC-CHK-02, TC-CHK-03)                                                                               |
| Threshold check     | The 2-second sign-in budget (TC-USR-03)                                                                                                    |

### Test data

- Shared data lives in `src/data`: users, products, baskets, customers, messages, addresses and defects. A table that only one test file uses sits at the top of that file.
- Expected amounts are calculated in whole cents from the price list, or written out by hand next to the step that checks them. They are never read from the screen.
- The named baskets of TC-CHK-02 have their totals written out by hand. The 63-basket sweep calculates them. If both agree with the shop, the calculation and the shop are both right.

### Environments

| Project  | Browser                | Screen                | Runs                                                        |
| -------- | ---------------------- | --------------------- | ----------------------------------------------------------- |
| chromium | Chromium               | Desktop, 1280 by 720  | Every case except TC-MOB-01                                 |
| firefox  | Firefox                | Desktop, 1280 by 720  | The same, without the two 63-basket tests                   |
| webkit   | WebKit (Safari engine) | Desktop, 1280 by 720  | The same, without the 63-basket tests and the keyboard case |
| phone    | WebKit                 | iPhone 15, 393 by 659 | Smoke suite and TC-MOB-01                                   |

The suite runs on macOS during development and on Linux in GitHub Actions on every push to `main`.

### Suites

Tags select a suite: `@smoke`, `@p1`, `@p2`, `@p3`, `@negative`, `@security`, `@defect`, `@a11y`, `@mobile`. For example `npm run test:smoke` or `npx playwright test --grep @security`.

### Entry and exit criteria

| Criterion | Condition                                                                                                                                                                                          |
| --------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Entry     | The shop answers, and lint, formatting, type check and the traceability check pass                                                                                                                 |
| Exit      | Every executed test ends as expected, either passed or as a confirmed known defect, and every written case is traced to a test. In the pipeline a test that only passes on a retry fails the build |

### How defects are handled

A test checks the correct behaviour. Where the shop is wrong today, the test calls `expectDefect('DEF-02')` on the line before the one assertion the defect breaks.

- Everything above that line still has to pass, so a broken locator or a failed sign-in cannot hide behind a known defect.
- When the assertion fails, the report counts the test as "known defect confirmed" and attaches a screenshot.
- When the shop fixes the defect, the assertion passes and the test turns red. That is the signal to remove the call and close the defect.

### How the suite stays reliable

- No fixed pauses. A lint rule forbids them in tests and page objects, and every assertion waits for the state it expects.
- Every test runs in its own browser context and prepares its own state, so tests do not depend on each other and run in parallel.
- After a click that changes page, the test waits for an element that only the new page has.
- Opening the menu is checked. On a slow machine WebKit can lose a click that arrives while a page is still being painted for the first time, so the menu helper clicks again until the menu is open. I found this in the pipeline, not on my laptop.
- Time is controlled where it matters. The slider and spinner tests take over the page clock, the receipt test fixes the moment of the order, and the footer test sets another year.
- On 5 December 2026 I ran the full suite five times in a row. No test changed its result.

## 7. Test case description

38 cases: 20 at P1, 12 at P2 and 6 at P3. 28 are positive and 10 are negative, and 8 of them are edge cases. 13 of them prove known defects. The full cases, with preconditions, data, steps and expected results, are in [TEST_CASES.md](TEST_CASES.md). Each test title starts with its case number, and [TRACEABILITY.md](TRACEABILITY.md) is generated from the code to show that every case has its tests.

| Area                    | Cases                           | Main techniques                                             |
| ----------------------- | ------------------------------- | ----------------------------------------------------------- |
| Sign-in and session     | TC-AUTH-01 to TC-AUTH-05        | Decision tables, state transitions                          |
| Catalogue               | TC-CAT-01 to TC-CAT-07          | Data comparison, equivalence classes, waiting on state      |
| Cart                    | TC-CART-01 to TC-CART-06        | State transitions, boundary values                          |
| Checkout                | TC-CHK-01 to TC-CHK-11          | Use case, full combination, decision table, boundary values |
| Menu and footer         | TC-NAV-01 to TC-NAV-03          | Use case, data comparison                                   |
| Users                   | TC-USR-01 to TC-USR-03          | Equivalence classes, seeded defects, threshold check        |
| Accessibility and phone | TC-ACC-01, TC-ACC-02, TC-MOB-01 | Automated scan, use case                                    |

### The two cases coded live in the recording

| Case                                                | Why this one                                                                                                                               |
| --------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| TC-CHK-01 Complete purchase of one product          | It is the most important path of a shop. It shows the page objects working together, one named step per written step, and the money checks |
| TC-AUTH-02 Each wrong sign-in shows its own message | It shows data-driven testing in the smallest space: one test body for every row of the table. One row is added live                        |

Everything else, including the page objects and the data tables these two cases use, was prepared before the recording.

## 8. Automation approach and rationale

| Decision          | Choice                                                                                                                                                     | Rationale                                                                                                                                                                                                                                                                                                                                          |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Tool              | Playwright Test 1.65                                                                                                                                       | Parallel runs, waiting built into every action and assertion, three browser engines, a clock that tests can control, trace viewer, HTML report and fixtures, all in one package                                                                                                                                                                    |
| Tools considered  | Selenium WebDriver, WebdriverIO, Cypress                                                                                                                   | All three can test this shop. With Selenium WebDriver the runner, the waiting, the report and the parallel runs are separate parts to put together and maintain. WebdriverIO needs more configuration for the same result. Cypress's own parallel mode needs its cloud service. Playwright has all of it in one package, including Safari's engine |
| Language          | JavaScript (ES modules) with type checking from JSDoc comments                                                                                             | Editor completion and early mistakes without a build step. `npm run typecheck` runs the same check in the pipeline                                                                                                                                                                                                                                 |
| Structure         | Page objects, one class per page, with Header, Menu and Footer as components                                                                               | A change on a page is fixed in one file, and tests read like the written steps                                                                                                                                                                                                                                                                     |
| Fixtures          | Page objects, a `user` option, `cartWith`, automatic sign-in and automatic evidence                                                                        | A test names what it needs and receives it ready. Signed-out tests say `test.use({ user: null })`                                                                                                                                                                                                                                                  |
| Locators          | `data-test` names through `getByTestId`, roles for the menu buttons                                                                                        | They do not change when the layout or the text changes. Two elements have no `data-test` name, the error marks and the menu panel, and are found by class                                                                                                                                                                                          |
| Data-driven tests | One test per row of a data table                                                                                                                           | A new case is often a new row. The rows show up as separate tests in the report                                                                                                                                                                                                                                                                    |
| State shortcuts   | The session cookie and the cart storage are set directly                                                                                                   | Tests are fast and independent. The real sign-in and add-to-cart flows have their own cases, so nothing is skipped                                                                                                                                                                                                                                 |
| Known defects     | `expectDefect()` on the line before the assertion the defect breaks                                                                                        | See "How defects are handled" in section 6                                                                                                                                                                                                                                                                                                         |
| Parallel runs     | `fullyParallel` locally, four shards in the pipeline with one merged report                                                                                | The full suite of more than 300 test runs takes under two minutes on a laptop                                                                                                                                                                                                                                                                      |
| Reporting         | HTML report with named steps, and screenshot, video and trace on failure. JSON results for the execution report                                            | Every failure can be replayed action by action in the trace viewer                                                                                                                                                                                                                                                                                 |
| Quality gates     | ESLint with the Playwright rules, Prettier, type check, traceability check                                                                                 | They run before the tests in the pipeline. The traceability check compares each case's file, priority and known defects with the code                                                                                                                                                                                                              |
| Newer methods     | A controlled page clock, an automated accessibility scan (axe-core), the PDF receipt read as text, a script that compares the written cases with the tests | The waits built into the Spinner and Slider pages pass at once and do not depend on real time. Accessibility and the receipt are checked on every push, not by eye. A case without a test, or a test without a case, fails the build                                                                                                               |
| Not used          | Cucumber, Allure, Docker                                                                                                                                   | Named steps already make the report readable without a second layer. The built-in report is enough. Docker becomes useful with screenshot comparison, a next step                                                                                                                                                                                  |

## 9. Assumptions and open questions

There is no written requirements document for the shop. Where the shop states no rule, I assumed the usual behaviour of an online shop. Each assumption is the expected result of a case, so a product owner can confirm or change it in one place.

| Assumption                                                                            | Case       | Today                                                                      |
| ------------------------------------------------------------------------------------- | ---------- | -------------------------------------------------------------------------- |
| Money is printed with two decimals                                                    | TC-CHK-03  | Broken, DEF-01                                                             |
| Logout ends the cart of the session                                                   | TC-CART-06 | Broken, DEF-02                                                             |
| An empty cart cannot be checked out                                                   | TC-CHK-07  | Broken, DEF-03                                                             |
| A value made only of spaces counts as empty                                           | TC-CHK-05  | Broken, DEF-04                                                             |
| Reset App State resets the whole page                                                 | TC-NAV-02  | Broken, DEF-05                                                             |
| An unknown product cannot be bought                                                   | TC-CAT-07  | Broken, DEF-06                                                             |
| The order needs the customer details, also when the overview is opened by its address | TC-CHK-10  | Broken, DEF-11                                                             |
| Enter in the last field submits the form, as on the sign-in page                      | TC-CHK-11  | Broken, DEF-12                                                             |
| The receipt prints the customer's name as typed                                       | TC-CHK-08  | Broken for Arabic letters, DEF-16                                          |
| Tax is 8 % of the item total, rounded to the nearest cent                             | TC-CHK-02  | Holds for all 63 baskets                                                   |
| Sign-in should reach the catalogue within 2 seconds                                   | TC-USR-03  | Holds except for `performance_glitch_user`                                 |
| The faulty demo users are broken on purpose                                           | TC-USR-02  | They are listed on the sign-in page and their names describe their defects |

### Open questions for the product owner

1. Should the catalogue keep the chosen sort order after the customer opens a product?
2. Should an unknown address show a "page not found" message instead of an empty page?
3. Should shop pages answer with HTTP status 200 instead of 404?
4. When two products cost the same, which comes first in a price sort?

## 10. Results

The last full run and the defects it confirmed are in [EXECUTION_REPORT.md](EXECUTION_REPORT.md). The sixteen defects are written up, with steps and evidence, in [DEFECT_REPORT.md](DEFECT_REPORT.md). Three of them matter most for a real shop: the item total printed with rounding noise (DEF-01), the cart shown to the next user (DEF-02) and the cart that cannot be reached with the keyboard (DEF-13).

## 11. Maintenance and next steps

### Adding a case

1. Write it in `docs/TEST_CASES.md` with a new case number.
2. Add a data row, or a test whose title starts with that number.
3. Run `npm run trace:check`. It fails until both sides match.

### When a defect is fixed

Its test reports "expected to fail, but passed". Remove the `expectDefect` call and close the defect in the defect report.

### When a page of the shop changes

Update its page object. Tests and data stay as they are.

### Next steps

- Screenshot comparison in a fixed Docker image, for layout defects like those of `visual_user`.
- API tests, if the shop gets an API.
- A nightly scheduled run with the report published.
- Accessibility scans of more states: the menu open, errors on screen, the phone layout.
