# Test cases

Expected results come from the shop itself and from the usual rules of an online shop where the shop states none. Those assumptions are listed in `TEST_DESIGN.md`, section 9.

| Field        | Meaning                                                                                                                                                                                                                                                                                            |
| ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Priority     | P1 must pass before a release and holds the smoke suite. P2 adds depth. P3 covers checks outside the main path                                                                                                                                                                                     |
| Type         | Positive: valid use works. Negative: invalid input or a forbidden action is refused. Edge: a boundary or an unusual but possible situation, for example an empty cart, a value made of spaces or a name in another script. Some data tables also hold edge rows inside a positive or negative case |
| Known defect | The case checks the correct behaviour of a feature that is broken today, so one of its assertions is expected to fail. `TEST_DESIGN.md`, section 6, explains how. Each defect is written up in `DEFECT_REPORT.md`                                                                                  |
| Runs         | How many tests the case produces, one per data row                                                                                                                                                                                                                                                 |
| Automated in | The test file. Case numbers are part of every test title, so `npx playwright test -g "TC-CART-03"` runs one case                                                                                                                                                                                   |

## Summary

| Case                                                                                                | Title                                                                         | Priority | Type                       | Known defect           |
| --------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- | -------- | -------------------------- | ---------------------- |
| [TC-AUTH-01](#tc-auth-01-a-valid-user-signs-in)                                                     | A valid user signs in                                                         | P1       | Positive                   | -                      |
| [TC-AUTH-02](#tc-auth-02-each-wrong-sign-in-shows-its-own-message)                                  | Each wrong sign-in shows its own message                                      | P1       | Negative                   | -                      |
| [TC-AUTH-03](#tc-auth-03-a-signed-out-visitor-cannot-open-any-page-behind-the-sign-in)              | A signed-out visitor cannot open any page behind the sign-in                  | P1       | Negative, security         | -                      |
| [TC-AUTH-04](#tc-auth-04-ending-the-session-closes-the-shop)                                        | Ending the session closes the shop                                            | P1       | Negative, security         | -                      |
| [TC-AUTH-05](#tc-auth-05-the-sign-in-error-can-be-closed-and-the-field-marks-go-with-it)            | The sign-in error can be closed and the field marks go with it                | P2       | Negative, usability        | -                      |
| [TC-CAT-01](#tc-cat-01-the-catalogue-lists-the-six-products-with-name-description-price-and-button) | The catalogue lists the six products with name, description, price and button | P1       | Positive                   | -                      |
| [TC-CAT-02](#tc-cat-02-each-sort-option-orders-the-list)                                            | Each sort option orders the list                                              | P1       | Positive                   | -                      |
| [TC-CAT-03](#tc-cat-03-each-product-page-matches-the-catalogue)                                     | Each product page matches the catalogue                                       | P1       | Positive                   | -                      |
| [TC-CAT-04](#tc-cat-04-every-product-shows-its-own-image-and-the-image-loads)                       | Every product shows its own image and the image loads                         | P1       | Positive                   | -                      |
| [TC-CAT-05](#tc-cat-05-dynamic-catalog-the-spinner-and-lazy-load-pages-show-their-products)         | Dynamic Catalog: the Spinner and Lazy Load pages show their products          | P3       | Positive                   | -                      |
| [TC-CAT-06](#tc-cat-06-dynamic-catalog-the-slider-shows-each-product-and-moves-on-by-itself)        | Dynamic Catalog: the Slider shows each product and moves on by itself         | P3       | Positive                   | -                      |
| [TC-CAT-07](#tc-cat-07-a-product-number-that-does-not-exist-is-not-offered-for-sale)                | A product number that does not exist is not offered for sale                  | P2       | Negative, edge             | DEF-06                 |
| [TC-CART-01](#tc-cart-01-adding-one-product-updates-the-badge-the-button-and-the-cart)              | Adding one product updates the badge, the button and the cart                 | P1       | Positive                   | -                      |
| [TC-CART-02](#tc-cart-02-adding-every-product-counts-up-to-six-and-keeps-the-order-of-adding)       | Adding every product counts up to six and keeps the order of adding           | P1       | Positive, edge             | -                      |
| [TC-CART-03](#tc-cart-03-removing-products-counts-down-and-the-badge-disappears-at-zero)            | Removing products counts down and the badge disappears at zero                | P1       | Positive                   | -                      |
| [TC-CART-04](#tc-cart-04-adding-and-removing-on-the-product-page-also-when-opened-from-the-cart)    | Adding and removing on the product page, also when opened from the cart       | P2       | Positive                   | -                      |
| [TC-CART-05](#tc-cart-05-the-cart-survives-a-page-reload-and-continue-shopping)                     | The cart survives a page reload and Continue Shopping                         | P1       | Positive                   | -                      |
| [TC-CART-06](#tc-cart-06-after-logout-the-next-user-starts-with-an-empty-cart)                      | After logout, the next user starts with an empty cart                         | P1       | Negative, security         | DEF-02                 |
| [TC-CHK-01](#tc-chk-01-complete-purchase-of-one-product)                                            | Complete purchase of one product                                              | P1       | Positive, end to end       | -                      |
| [TC-CHK-02](#tc-chk-02-tax-is-8--and-total-is-item-total-plus-tax)                                  | Tax is 8 % and Total is item total plus tax                                   | P1       | Positive                   | -                      |
| [TC-CHK-03](#tc-chk-03-the-item-total-is-printed-as-money-with-two-decimals)                        | The item total is printed as money with two decimals                          | P1       | Positive, edge             | DEF-01                 |
| [TC-CHK-04](#tc-chk-04-each-missing-field-shows-its-own-message)                                    | Each missing field shows its own message                                      | P1       | Negative                   | -                      |
| [TC-CHK-05](#tc-chk-05-blank-spaces-are-not-accepted-as-name-or-postal-code)                        | Blank spaces are not accepted as name or postal code                          | P2       | Negative, edge             | DEF-04                 |
| [TC-CHK-06](#tc-chk-06-cancel-keeps-the-cart)                                                       | Cancel keeps the cart                                                         | P1       | Positive                   | -                      |
| [TC-CHK-07](#tc-chk-07-checkout-is-not-offered-while-the-cart-is-empty)                             | Checkout is not offered while the cart is empty                               | P1       | Negative, edge             | DEF-03                 |
| [TC-CHK-08](#tc-chk-08-the-pdf-receipt-shows-the-same-products-amounts-and-customer-as-the-order)   | The PDF receipt shows the same products, amounts and customer as the order    | P3       | Positive                   | DEF-16                 |
| [TC-CHK-09](#tc-chk-09-valid-names-and-postal-codes-from-several-countries-are-accepted)            | Valid names and postal codes from several countries are accepted              | P2       | Positive, edge             | -                      |
| [TC-CHK-10](#tc-chk-10-the-order-cannot-be-finished-before-the-customer-details-are-entered)        | The order cannot be finished before the customer details are entered          | P2       | Negative, edge             | DEF-11                 |
| [TC-CHK-11](#tc-chk-11-pressing-enter-in-the-last-field-continues-to-the-overview)                  | Pressing Enter in the last field continues to the overview                    | P2       | Positive, edge             | DEF-12                 |
| [TC-NAV-01](#tc-nav-01-the-menu-opens-and-closes-and-its-entries-lead-to-the-right-places)          | The menu opens and closes, and its entries lead to the right places           | P2       | Positive                   | -                      |
| [TC-NAV-02](#tc-nav-02-reset-app-state-empties-the-cart-and-restores-every-button)                  | Reset App State empties the cart and restores every button                    | P2       | Positive                   | DEF-05                 |
| [TC-NAV-03](#tc-nav-03-the-footer-links-and-the-copyright-line-are-right)                           | The footer links and the copyright line are right                             | P2       | Positive                   | -                      |
| [TC-USR-01](#tc-usr-01-the-purchase-path-works-for-both-healthy-users)                              | The purchase path works for both healthy users                                | P1       | Positive                   | -                      |
| [TC-USR-02](#tc-usr-02-the-same-checks-catch-the-three-faulty-users)                                | The same checks catch the three faulty users                                  | P2       | Positive, defect detection | DEF-07, DEF-08, DEF-09 |
| [TC-USR-03](#tc-usr-03-sign-in-reaches-the-catalogue-within-2-seconds)                              | Sign-in reaches the catalogue within 2 seconds                                | P2       | Positive, performance      | DEF-10                 |
| [TC-ACC-01](#tc-acc-01-no-wcag-22-a-or-aa-violation-is-detected)                                    | No WCAG 2.2 A or AA violation is detected                                     | P3       | Positive, accessibility    | DEF-14, DEF-15         |
| [TC-ACC-02](#tc-acc-02-a-purchase-can-be-made-with-the-keyboard-only)                               | A purchase can be made with the keyboard only                                 | P3       | Positive, accessibility    | DEF-13                 |
| [TC-MOB-01](#tc-mob-01-the-purchase-path-works-on-a-phone-sized-screen)                             | The purchase path works on a phone-sized screen                               | P3       | Positive, responsive       | -                      |

38 cases: 20 at P1, 12 at P2 and 6 at P3. 28 are positive and 10 are negative, and 8 of them are edge cases. 13 of them prove a known defect.

## Sign-in and session

### TC-AUTH-01 A valid user signs in

| Field         | Value                                                                                            |
| ------------- | ------------------------------------------------------------------------------------------------ |
| Priority      | P1 (smoke)                                                                                       |
| Type          | Positive                                                                                         |
| Technique     | Use case, two ways to submit                                                                     |
| Covers        | Sign-in form, password field, browser tab title                                                  |
| Preconditions | Signed out                                                                                       |
| Test data     | `standard_user` / `secret_sauce`. Row 1 presses Login, row 2 presses Enter in the password field |
| Runs          | 2 per browser, one per way to submit                                                             |
| Tags          | `@p1` `@smoke` (row 1)                                                                           |
| Automated in  | `tests/auth/login.spec.js`                                                                       |

| Step | Action                                                                          | Expected result                                                                   |
| ---- | ------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| 1    | Open the sign-in page                                                           | The browser tab reads Swag Labs                                                   |
| 2    | Look at the password field                                                      | It hides what is typed (a password field)                                         |
| 3    | Enter `standard_user` and `secret_sauce`, then press Login (row 2: press Enter) | The catalogue opens at `/inventory.html` with the title Products and six products |

### TC-AUTH-02 Each wrong sign-in shows its own message

| Field         | Value                                                                                 |
| ------------- | ------------------------------------------------------------------------------------- |
| Priority      | P1                                                                                    |
| Type          | Negative                                                                              |
| Technique     | Equivalence classes, decision table                                                   |
| Covers        | Sign-in validation and messages                                                       |
| Preconditions | Signed out                                                                            |
| Test data     | The table below, one test per row                                                     |
| Runs          | 9 per browser, one per row. The ninth row is added to the data table in the recording |
| Tags          | `@p1` `@negative`                                                                     |
| Automated in  | `tests/auth/login-errors.spec.js`                                                     |

| Row                             | User name                       | Password         | Expected message                                                          |
| ------------------------------- | ------------------------------- | ---------------- | ------------------------------------------------------------------------- |
| both fields empty               | (empty)                         | (empty)          | Epic sadface: Username is required                                        |
| user name empty                 | (empty)                         | `secret_sauce`   | Epic sadface: Username is required                                        |
| password empty                  | `standard_user`                 | (empty)          | Epic sadface: Password is required                                        |
| wrong password                  | `standard_user`                 | `wrong_password` | Epic sadface: Username and password do not match any user in this service |
| unknown user                    | `unknown_user`                  | `secret_sauce`   | Epic sadface: Username and password do not match any user in this service |
| locked-out user                 | `locked_out_user`               | `secret_sauce`   | Epic sadface: Sorry, this user has been locked out.                       |
| user name in capitals           | `STANDARD_USER`                 | `secret_sauce`   | Epic sadface: Username and password do not match any user in this service |
| password in capitals            | `standard_user`                 | `SECRET_SAUCE`   | Epic sadface: Username and password do not match any user in this service |
| user name with a space in front | one space, then `standard_user` | `secret_sauce`   | Epic sadface: Username and password do not match any user in this service |

| Step | Action                                                   | Expected result                                                           |
| ---- | -------------------------------------------------------- | ------------------------------------------------------------------------- |
| 1    | Open the sign-in page                                    | The sign-in form is shown                                                 |
| 2    | Enter the user name and password of the row, press Login | The message of the row is shown and the user is still on the sign-in page |

The first eight rows are prepared in `src/data/users.js`. The ninth row is added there during the recording, to show that a new check costs one row of data. It also shows that the sign-in does not trim spaces. By contrast, the checkout form accepts a value made of spaces only (DEF-04).

### TC-AUTH-03 A signed-out visitor cannot open any page behind the sign-in

| Field         | Value                                               |
| ------------- | --------------------------------------------------- |
| Priority      | P1                                                  |
| Type          | Negative, security                                  |
| Technique     | Decision table                                      |
| Covers        | Access control of all nine pages behind the sign-in |
| Preconditions | Signed out                                          |
| Test data     | The nine addresses below, one test per page         |
| Runs          | 9 per browser                                       |
| Tags          | `@p1` `@negative` `@security`                       |
| Automated in  | `tests/auth/access-control.spec.js`                 |

| Page                      | Address                           | Address named in the message      |
| ------------------------- | --------------------------------- | --------------------------------- |
| catalogue                 | `/inventory.html`                 | `/inventory.html`                 |
| product page              | `/inventory-item.html?id=4`       | `/inventory-item.html`            |
| cart                      | `/cart.html`                      | `/cart.html`                      |
| checkout information      | `/checkout-step-one.html`         | `/checkout-step-one.html`         |
| checkout overview         | `/checkout-step-two.html`         | `/checkout-step-two.html`         |
| checkout complete         | `/checkout-complete.html`         | `/checkout-complete.html`         |
| Dynamic Catalog Lazy Load | `/dynamic-catalog-lazy-load.html` | `/dynamic-catalog-lazy-load.html` |
| Dynamic Catalog Spinner   | `/dynamic-catalog-spinner.html`   | `/dynamic-catalog-spinner.html`   |
| Dynamic Catalog Slider    | `/dynamic-catalog-slider.html`    | `/dynamic-catalog-slider.html`    |

| Step | Action                                        | Expected result                                                                                                      |
| ---- | --------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| 1    | Type the address of the page while signed out | The sign-in page opens at / with the message Epic sadface: You can only access '`{address}'` when you are logged in. |

### TC-AUTH-04 Ending the session closes the shop

| Field         | Value                                                                                                        |
| ------------- | ------------------------------------------------------------------------------------------------------------ |
| Priority      | P1                                                                                                           |
| Type          | Negative, security                                                                                           |
| Technique     | State transition                                                                                             |
| Covers        | Logout, the browser Back button, session expiry                                                              |
| Preconditions | `standard_user` is signed in. The catalogue is open                                                          |
| Test data     | Test 1: logout from the menu. Test 2: the session cookie is removed, which is what happens after ten minutes |
| Runs          | 2 per browser                                                                                                |
| Tags          | `@p1` `@security`                                                                                            |
| Automated in  | `tests/auth/session.spec.js`                                                                                 |

| Step | Action                                                | Expected result                                                                     |
| ---- | ----------------------------------------------------- | ----------------------------------------------------------------------------------- |
| 1    | Test 1. Choose Logout in the menu                     | The sign-in page opens                                                              |
| 2    | Press the browser Back button                         | The sign-in page stays, with the message for `/inventory.html`. No product is shown |
| 3    | Type `/inventory.html`                                | The sign-in page stays, with the same message                                       |
| 4    | Test 2. Let the session end, then click the cart icon | The sign-in page opens with the message for `/cart.html`                            |

### TC-AUTH-05 The sign-in error can be closed and the field marks go with it

| Field         | Value                                              |
| ------------- | -------------------------------------------------- |
| Priority      | P2                                                 |
| Type          | Negative, usability                                |
| Technique     | Error guessing                                     |
| Covers        | The close button of the sign-in error              |
| Preconditions | Signed out                                         |
| Test data     | `standard_user` with the password `wrong_password` |
| Runs          | 1 per browser                                      |
| Tags          | `@p2` `@negative`                                  |
| Automated in  | `tests/auth/login.spec.js`                         |

| Step | Action                                    | Expected result                                       |
| ---- | ----------------------------------------- | ----------------------------------------------------- |
| 1    | Sign in with the wrong password           | The message is shown and both fields carry a red mark |
| 2    | Press the close button (X) of the message | The message and both red marks are gone               |

## Catalogue

### TC-CAT-01 The catalogue lists the six products with name, description, price and button

| Field         | Value                                      |
| ------------- | ------------------------------------------ |
| Priority      | P1 (smoke)                                 |
| Type          | Positive                                   |
| Technique     | Data comparison with the price list        |
| Covers        | Catalogue content                          |
| Preconditions | `standard_user` is signed in               |
| Test data     | The six products of `src/data/products.js` |
| Runs          | 1 per browser                              |
| Tags          | `@p1` `@smoke`                             |
| Automated in  | `tests/catalogue/listing.spec.js`          |

| Step | Action             | Expected result                                                                |
| ---- | ------------------ | ------------------------------------------------------------------------------ |
| 1    | Open the catalogue | The title is Products                                                          |
| 2    | Read the list      | Six products in name order, A to Z                                             |
| 3    | Read each product  | Its description and price match the price list and its button says Add to cart |

### TC-CAT-02 Each sort option orders the list

| Field         | Value                                       |
| ------------- | ------------------------------------------- |
| Priority      | P1                                          |
| Type          | Positive                                    |
| Technique     | Equivalence classes                         |
| Covers        | The sort list of the catalogue              |
| Preconditions | `standard_user` is signed in                |
| Test data     | The four options below, one test per option |
| Runs          | 4 per browser                               |
| Tags          | `@p1`                                       |
| Automated in  | `tests/catalogue/sorting.spec.js`           |

| Option              | Ordered by        | First and last                                            | Chosen after        |
| ------------------- | ----------------- | --------------------------------------------------------- | ------------------- |
| Name (A to Z)       | name, ascending   | Sauce Labs Backpack ... Test.allTheThings() T-Shirt (Red) | Name (Z to A)       |
| Name (Z to A)       | name, descending  | Test.allTheThings() T-Shirt (Red) ... Sauce Labs Backpack | Price (low to high) |
| Price (low to high) | price, ascending  | $7.99 ... $49.99                                          | Price (high to low) |
| Price (high to low) | price, descending | $49.99 ... $7.99                                          | Name (A to Z)       |

| Step | Action                                    | Expected result                                                                            |
| ---- | ----------------------------------------- | ------------------------------------------------------------------------------------------ |
| 1    | Open the catalogue                        | The sort list shows Name (A to Z), the default, and the list is in that order              |
| 2    | Choose the next option of the table first | The sort list shows that option                                                            |
| 3    | Choose the option of the row              | The sort list shows it, the names (or the prices) are in its order and six products remain |

Each option is chosen after a different one, so a sort list that does nothing fails every row. Two products cost $15.99 and no rule says which comes first, so the price rows check the prices only.

### TC-CAT-03 Each product page matches the catalogue

| Field         | Value                                                      |
| ------------- | ---------------------------------------------------------- |
| Priority      | P1                                                         |
| Type          | Positive                                                   |
| Technique     | Data comparison                                            |
| Covers        | Product pages, Back to products, links from name and image |
| Preconditions | `standard_user` is signed in                               |
| Test data     | The six products, one test per product                     |
| Runs          | 6 per browser                                              |
| Tags          | `@p1`                                                      |
| Automated in  | `tests/catalogue/product-page.spec.js`                     |

| Step | Action                                        | Expected result                                                                                                        |
| ---- | --------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| 1    | Open the catalogue and click the product name | The product page opens at `/inventory-item.html?id=``{product number}`                                                 |
| 2    | Read the page                                 | Same name, description and price as the price list, the picture of that product described by its name, and Add to cart |
| 3    | Press Back to products                        | The catalogue opens                                                                                                    |
| 4    | Click the product image                       | The same product page opens                                                                                            |

### TC-CAT-04 Every product shows its own image and the image loads

| Field         | Value                               |
| ------------- | ----------------------------------- |
| Priority      | P1                                  |
| Type          | Positive                            |
| Technique     | Error guessing                      |
| Covers        | Catalogue images                    |
| Preconditions | `standard_user` is signed in        |
| Test data     | The image file name of each product |
| Runs          | 1 per browser                       |
| Tags          | `@p1`                               |
| Automated in  | `tests/catalogue/listing.spec.js`   |

| Step | Action             | Expected result                                                                           |
| ---- | ------------------ | ----------------------------------------------------------------------------------------- |
| 1    | Open the catalogue | Six product cards                                                                         |
| 2    | Look at each image | It is the picture of that product, it is described by the product name, and it has loaded |

### TC-CAT-05 Dynamic Catalog: the Spinner and Lazy Load pages show their products

| Field         | Value                                                                                 |
| ------------- | ------------------------------------------------------------------------------------- |
| Priority      | P3                                                                                    |
| Type          | Positive                                                                              |
| Technique     | Waiting on state, controlled clock                                                    |
| Covers        | Dynamic Catalog entries of the menu, Spinner page, Lazy Load page                     |
| Preconditions | `standard_user` is signed in. The catalogue is open                                   |
| Test data     | Test 1: Spinner, with the page clock under the control of the test. Test 2: Lazy Load |
| Runs          | 2 per browser                                                                         |
| Tags          | `@p3`                                                                                 |
| Automated in  | `tests/catalogue/dynamic-catalog.spec.js`                                             |

| Step | Action                                                              | Expected result                                                            |
| ---- | ------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| 1    | Test 1. Open the menu and Dynamic Catalog, then stop the page clock | The entries Lazy Load, Spinner and Slider are shown                        |
| 2    | Choose Spinner                                                      | The page Dynamic Catalog - Spinner opens with a spinner and no product yet |
| 3    | Let four seconds pass on the page clock                             | The six products replace the spinner, in the order of their numbers        |
| 4    | Test 2. Open the menu, then Dynamic Catalog, then Lazy Load         | Eight products and four Loading… placeholders                              |
| 5    | Scroll to the end of the list                                       | More products load                                                         |

### TC-CAT-06 Dynamic Catalog: the Slider shows each product and moves on by itself

| Field         | Value                                                                               |
| ------------- | ----------------------------------------------------------------------------------- |
| Priority      | P3                                                                                  |
| Type          | Positive                                                                            |
| Technique     | State transition, controlled clock                                                  |
| Covers        | Slider dots, automatic change every two seconds                                     |
| Preconditions | `standard_user` is signed in. The Slider page is open and the page clock is stopped |
| Test data     | Test 1: the six dots. Test 2: the timer                                             |
| Runs          | 2 per browser                                                                       |
| Tags          | `@p3`                                                                               |
| Automated in  | `tests/catalogue/dynamic-catalog.spec.js`                                           |

| Step | Action                                                    | Expected result                                                                                              |
| ---- | --------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| 1    | Test 1. Press each dot in turn                            | The dot is named Show `{product}`, the slider shows that product and price, and the dot is marked as current |
| 2    | Test 2. Show the first product, then let two seconds pass | The second product is shown and its dot is current                                                           |
| 3    | Let ten more seconds pass                                 | The slider is back at the first product                                                                      |

### TC-CAT-07 A product number that does not exist is not offered for sale

| Field         | Value                                  |
| ------------- | -------------------------------------- |
| Priority      | P2                                     |
| Type          | Negative, edge                         |
| Technique     | Error guessing                         |
| Covers        | Product page with an unknown number    |
| Preconditions | `standard_user` is signed in           |
| Test data     | Product number 99                      |
| Runs          | 1 per browser                          |
| Tags          | `@p2` `@negative` `@defect`            |
| Known defect  | DEF-06                                 |
| Automated in  | `tests/catalogue/product-page.spec.js` |

| Step | Action                            | Expected result                  |
| ---- | --------------------------------- | -------------------------------- |
| 1    | Open `/inventory-item.html?id=99` | A product page opens             |
| 2    | Look for Add to cart              | No Add to cart button is offered |

## Cart

### TC-CART-01 Adding one product updates the badge, the button and the cart

| Field         | Value                                           |
| ------------- | ----------------------------------------------- |
| Priority      | P1 (smoke)                                      |
| Type          | Positive                                        |
| Technique     | Use case                                        |
| Covers        | Add to cart, badge, cart line                   |
| Preconditions | `standard_user` is signed in. The cart is empty |
| Test data     | Sauce Labs Backpack, $29.99                     |
| Runs          | 1 per browser                                   |
| Tags          | `@p1` `@smoke`                                  |
| Automated in  | `tests/cart/cart.spec.js`                       |

| Step | Action                            | Expected result                                                                            |
| ---- | --------------------------------- | ------------------------------------------------------------------------------------------ |
| 1    | Open the catalogue                | The title is Products and the cart icon has no badge                                       |
| 2    | Press Add to cart on the Backpack | The badge shows 1 and the button says Remove                                               |
| 3    | Open the cart                     | The title is Your Cart and one line shows quantity 1, the name, the description and $29.99 |

### TC-CART-02 Adding every product counts up to six and keeps the order of adding

| Field         | Value                                                                                                                         |
| ------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| Priority      | P1                                                                                                                            |
| Type          | Positive, edge                                                                                                                |
| Technique     | Boundary values (empty to full), use case                                                                                     |
| Covers        | Badge count, order of cart lines                                                                                              |
| Preconditions | `standard_user` is signed in. The cart is empty                                                                               |
| Test data     | Order of adding: Onesie, Backpack, Fleece Jacket, Bike Light, Red T-Shirt, Bolt T-Shirt (not the catalogue order, on purpose) |
| Runs          | 1 per browser                                                                                                                 |
| Tags          | `@p1`                                                                                                                         |
| Automated in  | `tests/cart/cart.spec.js`                                                                                                     |

| Step | Action                          | Expected result                                        |
| ---- | ------------------------------- | ------------------------------------------------------ |
| 1    | Add the six products one by one | The badge counts 1, 2, 3, 4, 5, 6                      |
| 2    | Open the cart                   | Six lines in the order of adding, each with quantity 1 |

### TC-CART-03 Removing products counts down and the badge disappears at zero

| Field         | Value                                                                                                             |
| ------------- | ----------------------------------------------------------------------------------------------------------------- |
| Priority      | P1                                                                                                                |
| Type          | Positive                                                                                                          |
| Technique     | State transition                                                                                                  |
| Covers        | Remove on the catalogue and in the cart                                                                           |
| Preconditions | `standard_user` is signed in. The cart is empty                                                                   |
| Test data     | Test 1 removes on the catalogue. Test 2 removes in the cart and starts with the Backpack and the Bike Light in it |
| Runs          | 2 per browser                                                                                                     |
| Tags          | `@p1`                                                                                                             |
| Automated in  | `tests/cart/cart.spec.js`                                                                                         |

| Step | Action                                                       | Expected result                                         |
| ---- | ------------------------------------------------------------ | ------------------------------------------------------- |
| 1    | Test 1. Add the Backpack and the Bike Light on the catalogue | The badge shows 2                                       |
| 2    | Remove the Backpack                                          | The badge shows 1 and its button says Add to cart again |
| 3    | Remove the Bike Light                                        | No badge                                                |
| 4    | Test 2. Open the cart and remove the Backpack                | Only the Bike Light is left and the badge shows 1       |
| 5    | Remove the Bike Light                                        | No line and no badge                                    |

### TC-CART-04 Adding and removing on the product page, also when opened from the cart

| Field         | Value                                           |
| ------------- | ----------------------------------------------- |
| Priority      | P2                                              |
| Type          | Positive                                        |
| Technique     | State transition                                |
| Covers        | Product page buttons, link from a cart line     |
| Preconditions | `standard_user` is signed in. The cart is empty |
| Test data     | Sauce Labs Fleece Jacket                        |
| Runs          | 1 per browser                                   |
| Tags          | `@p2`                                           |
| Automated in  | `tests/cart/cart.spec.js`                       |

| Step | Action                                                           | Expected result                                  |
| ---- | ---------------------------------------------------------------- | ------------------------------------------------ |
| 1    | Open the product page of the Fleece Jacket and press Add to cart | The badge shows 1 and Remove is shown            |
| 2    | Press Back to products                                           | The catalogue shows Remove for the Fleece Jacket |
| 3    | Open the cart and click the product name in its line             | Its product page opens and shows Remove          |
| 4    | Press Remove                                                     | No badge and Add to cart is shown again          |

### TC-CART-05 The cart survives a page reload and Continue Shopping

| Field         | Value                                           |
| ------------- | ----------------------------------------------- |
| Priority      | P1                                              |
| Type          | Positive                                        |
| Technique     | State transition                                |
| Covers        | Cart storage in the browser, Continue Shopping  |
| Preconditions | `standard_user` is signed in. The cart is empty |
| Test data     | Sauce Labs Backpack and Sauce Labs Bike Light   |
| Runs          | 1 per browser                                   |
| Tags          | `@p1`                                           |
| Automated in  | `tests/cart/cart.spec.js`                       |

| Step | Action                              | Expected result                                                      |
| ---- | ----------------------------------- | -------------------------------------------------------------------- |
| 1    | Add both products and open the cart | Two lines                                                            |
| 2    | Reload the page                     | Both lines are still there and the badge shows 2                     |
| 3    | Press Continue Shopping             | The catalogue opens, the badge shows 2 and both products show Remove |

### TC-CART-06 After logout, the next user starts with an empty cart

| Field         | Value                                                                   |
| ------------- | ----------------------------------------------------------------------- |
| Priority      | P1                                                                      |
| Type          | Negative, security                                                      |
| Technique     | Error guessing                                                          |
| Covers        | Cart and logout, two users on one browser                               |
| Preconditions | Signed out                                                              |
| Test data     | `standard_user`, then `performance_glitch_user` (a second healthy user) |
| Runs          | 1 per browser                                                           |
| Tags          | `@p1` `@security` `@defect`                                             |
| Known defect  | DEF-02                                                                  |
| Automated in  | `tests/cart/cart-privacy.spec.js`                                       |

| Step | Action                                                 | Expected result                                                            |
| ---- | ------------------------------------------------------ | -------------------------------------------------------------------------- |
| 1    | `standard_user` signs in and adds the Backpack         | The badge shows 1                                                          |
| 2    | `standard_user` logs out                               | The sign-in page opens                                                     |
| 3    | `performance_glitch_user` signs in on the same browser | The catalogue opens with six products                                      |
| 4    | Look at the cart icon, then open the cart              | No badge and no line. The first user's choice is not shown to someone else |

## Checkout

### TC-CHK-01 Complete purchase of one product

| Field         | Value                                                                |
| ------------- | -------------------------------------------------------------------- |
| Priority      | P1 (smoke)                                                           |
| Type          | Positive, end to end                                                 |
| Technique     | Use case                                                             |
| Covers        | Catalogue, cart, both checkout steps, confirmation                   |
| Preconditions | `standard_user` is signed in. The cart is empty                      |
| Test data     | Product: Sauce Labs Backpack ($29.99). Customer: Ahmed, Samir, 12271 |
| Runs          | 1 per browser and on the phone                                       |
| Tags          | `@p1` `@smoke`                                                       |
| Automated in  | `tests/checkout/purchase.spec.js`                                    |

| Step | Action                                                     | Expected result                                                                                                                  |
| ---- | ---------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| 1    | Add the Backpack from the catalogue                        | The badge shows 1                                                                                                                |
| 2    | Open the cart                                              | One line: Sauce Labs Backpack, quantity 1, $29.99                                                                                |
| 3    | Press Checkout, enter the customer details, press Continue | The page Checkout: Overview opens                                                                                                |
| 4    | Read the overview                                          | The Backpack line, payment SauceCard #31337, delivery Free Pony Express Delivery!, Item total: $29.99, Tax: $2.40, Total: $32.39 |
| 5    | Press Finish                                               | Thank you for your order! and the dispatch message are shown                                                                     |
| 6    | Look at the badge, then press Back Home                    | No badge. The catalogue opens with no badge                                                                                      |

### TC-CHK-02 Tax is 8 % and Total is item total plus tax

| Field         | Value                                                                                                                             |
| ------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| Priority      | P1                                                                                                                                |
| Type          | Positive                                                                                                                          |
| Technique     | Boundary values, full combination                                                                                                 |
| Covers        | Overview amounts                                                                                                                  |
| Preconditions | `standard_user` is signed in                                                                                                      |
| Test data     | Eight named baskets (below), one test each, and a ninth test that checks all 63 baskets. Expected amounts are worked out in cents |
| Runs          | 8 per browser, plus the 63-basket test on Chromium                                                                                |
| Tags          | `@p1`                                                                                                                             |
| Automated in  | `tests/checkout/totals.spec.js`                                                                                                   |

| Basket                                       | Products                         | Item total | Tax    | Total   |
| -------------------------------------------- | -------------------------------- | ---------- | ------ | ------- |
| the cheapest product                         | Onesie                           | $7.99      | $0.64  | $8.63   |
| the most expensive product                   | Fleece Jacket                    | $49.99     | $4.00  | $53.99  |
| the Backpack                                 | Backpack                         | $29.99     | $2.40  | $32.39  |
| two products                                 | Backpack, Bike Light             | $39.98     | $3.20  | $43.18  |
| two products with the same price             | Bolt T-Shirt, Red T-Shirt        | $31.98     | $2.56  | $34.54  |
| a pair whose item total shows rounding noise | Onesie, Fleece Jacket            | $57.98     | $4.64  | $62.62  |
| three products                               | Bike Light, Bolt T-Shirt, Onesie | $33.97     | $2.72  | $36.69  |
| all six products                             | all six                          | $129.94    | $10.40 | $140.34 |

| Step | Action                                                                                   | Expected result                                                                                      |
| ---- | ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| 1    | Put the basket in the cart, press Checkout, enter valid customer details, press Continue | The overview lists every product of the basket                                                       |
| 2    | Read Tax and Total                                                                       | As in the table: tax is 8 % of the item total, rounded to the cent, and total is item total plus tax |
| 3    | Read the item total                                                                      | It amounts to the sum of the prices (compared as a number. TC-CHK-03 checks how it is printed)       |

Every price ends in .99, so the exact tax always lies 0.52 to 0.92 of a cent above a whole cent and always rounds up. The six-product basket (0.52) is the closest to the half cent. The 63-basket test runs on Chromium only, because the arithmetic does not depend on the browser.

### TC-CHK-03 The item total is printed as money with two decimals

| Field         | Value                                                                  |
| ------------- | ---------------------------------------------------------------------- |
| Priority      | P1                                                                     |
| Type          | Positive, edge                                                         |
| Technique     | Full combination                                                       |
| Covers        | How the overview prints the item total                                 |
| Preconditions | `standard_user` is signed in                                           |
| Test data     | All 63 baskets, each product added in the order of its number (0 to 5) |
| Runs          | 1, on Chromium                                                         |
| Tags          | `@p1` `@defect`                                                        |
| Known defect  | DEF-01                                                                 |
| Automated in  | `tests/checkout/totals.spec.js`                                        |

| Step | Action                                                     | Expected result                                                                  |
| ---- | ---------------------------------------------------------- | -------------------------------------------------------------------------------- |
| 1    | For each basket: put it in the cart and go to the overview | The overview opens                                                               |
| 2    | Read the item total                                        | It reads Item total: $`{dollars}`.`{two digits}`, for example Item total: $57.98 |

18 of the 63 baskets fail today. The test lists each one with the printed and the expected amount.

### TC-CHK-04 Each missing field shows its own message

| Field         | Value                                                                                               |
| ------------- | --------------------------------------------------------------------------------------------------- |
| Priority      | P1                                                                                                  |
| Type          | Negative                                                                                            |
| Technique     | Decision table                                                                                      |
| Covers        | Checkout information form                                                                           |
| Preconditions | `standard_user` is signed in. The cart holds the Backpack. The information step of checkout is open |
| Test data     | The table below, one test per row, plus one test that closes the message                            |
| Runs          | 6 per browser                                                                                       |
| Tags          | `@p1` `@negative`                                                                                   |
| Automated in  | `tests/checkout/validation.spec.js`                                                                 |

| Row                    | First name | Last name | Postal code | Expected message               |
| ---------------------- | ---------- | --------- | ----------- | ------------------------------ |
| all three fields empty |            |           |             | Error: First Name is required  |
| only the first name    | Ahmed      |           |             | Error: Last Name is required   |
| postal code missing    | Ahmed      | Samir     |             | Error: Postal Code is required |
| first name missing     |            | Samir     | 12271       | Error: First Name is required  |
| last name missing      | Ahmed      |           | 12271       | Error: Last Name is required   |

| Step | Action                                                                | Expected result                                                                      |
| ---- | --------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| 1    | Enter the values of the row and press Continue                        | The message of the row is shown and the customer stays on Checkout: Your Information |
| 2    | Extra test. Press Continue with an empty form, then close the message | The message and the red marks on the three fields are gone                           |

The shop checks the fields from top to bottom and names the first empty one.

### TC-CHK-05 Blank spaces are not accepted as name or postal code

| Field         | Value                                                                                               |
| ------------- | --------------------------------------------------------------------------------------------------- |
| Priority      | P2                                                                                                  |
| Type          | Negative, edge                                                                                      |
| Technique     | Boundary values                                                                                     |
| Covers        | Checkout information form                                                                           |
| Preconditions | `standard_user` is signed in. The cart holds the Backpack. The information step of checkout is open |
| Test data     | One blank space in each of the three fields                                                         |
| Runs          | 1 per browser                                                                                       |
| Tags          | `@p2` `@negative` `@defect`                                                                         |
| Known defect  | DEF-04                                                                                              |
| Automated in  | `tests/checkout/validation.spec.js`                                                                 |

| Step | Action                                           | Expected result               |
| ---- | ------------------------------------------------ | ----------------------------- |
| 1    | Enter one space in each field and press Continue | Error: First Name is required |

### TC-CHK-06 Cancel keeps the cart

| Field         | Value                                                                        |
| ------------- | ---------------------------------------------------------------------------- |
| Priority      | P1                                                                           |
| Type          | Positive                                                                     |
| Technique     | State transition                                                             |
| Covers        | Cancel on both checkout steps                                                |
| Preconditions | `standard_user` is signed in. The cart holds the Backpack and the Bike Light |
| Test data     | Test 1: Cancel on the information step. Test 2: Cancel on the overview       |
| Runs          | 2 per browser                                                                |
| Tags          | `@p1`                                                                        |
| Automated in  | `tests/checkout/navigation.spec.js`                                          |

| Step | Action                                             | Expected result                                         |
| ---- | -------------------------------------------------- | ------------------------------------------------------- |
| 1    | Test 1. Open the cart, press Checkout, then Cancel | The cart opens with both products and the badge shows 2 |
| 2    | Test 2. Go to the overview, then press Cancel      | The catalogue opens and the badge still shows 2         |

### TC-CHK-07 Checkout is not offered while the cart is empty

| Field         | Value                                           |
| ------------- | ----------------------------------------------- |
| Priority      | P1                                              |
| Type          | Negative, edge                                  |
| Technique     | Error guessing                                  |
| Covers        | Checkout button of an empty cart                |
| Preconditions | `standard_user` is signed in. The cart is empty |
| Test data     | No product                                      |
| Runs          | 1 per browser                                   |
| Tags          | `@p1` `@negative` `@defect`                     |
| Known defect  | DEF-03                                          |
| Automated in  | `tests/checkout/navigation.spec.js`             |

| Step | Action                      | Expected result                                 |
| ---- | --------------------------- | ----------------------------------------------- |
| 1    | Open the cart               | The title is Your Cart and there is no line     |
| 2    | Look at the Checkout button | It cannot be pressed, so no order can be placed |

### TC-CHK-08 The PDF receipt shows the same products, amounts and customer as the order

| Field         | Value                                                                                                                                        |
| ------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| Priority      | P3                                                                                                                                           |
| Type          | Positive                                                                                                                                     |
| Technique     | Data comparison, equivalence classes                                                                                                         |
| Covers        | Generate PDF order on the last page                                                                                                          |
| Preconditions | `standard_user` is signed in. The page clock is fixed at 5 December 2026, 10:30:45 UTC                                                       |
| Test data     | Test 1: Onesie and Fleece Jacket for the customer Ahmed, Samir, 12271. Then one test per customer of the table below, each with the Backpack |
| Runs          | 5 per browser                                                                                                                                |
| Tags          | `@p3` `@defect` (the Arabic row)                                                                                                             |
| Known defect  | DEF-16                                                                                                                                       |
| Automated in  | `tests/checkout/receipt.spec.js`                                                                                                             |

| Row                                                    | First name | Last name     | Postal code | Known defect |
| ------------------------------------------------------ | ---------- | ------------- | ----------- | ------------ |
| Canada, accents and a hyphen, postal code with a space | Émilie     | Côté-Tremblay | K1A 0B1     |              |
| United States, apostrophe, five-digit ZIP code         | Mary-Jane  | O'Neil        | 10001       |              |
| United Kingdom, letters and digits in the postcode     | Zoë        | Smith Jr.     | SW1A 1AA    |              |
| Saudi Arabia, Arabic letters                           | أحمد       | سمير          | 12271       | DEF-16       |

| Step | Action                                                                             | Expected result                                                                                       |
| ---- | ---------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| 1    | Test 1. Place the order and press Generate PDF order                               | A file named swag-labs-order-2026-12-05_10-30-45.pdf is downloaded                                    |
| 2    | Read the top of the receipt                                                        | Order Receipt, then Order Date December 5, 2026 at 10:30 AM, then the customer: Ahmed Samir and 12271 |
| 3    | Read the items                                                                     | Sauce Labs Onesie $7.99 and Sauce Labs Fleece Jacket $49.99                                           |
| 4    | Read the amounts                                                                   | Item total $57.98, Tax $4.64, Total $62.62, each with exactly two decimals                            |
| 5    | Customer tests. Order the Backpack as the customer of the row and read the receipt | The postal code and the full name are printed as typed                                                |

The receipt prints $57.98 where the screen shows $57.980000000000004 (DEF-01). The Arabic name comes out as unreadable characters (DEF-16).

### TC-CHK-09 Valid names and postal codes from several countries are accepted

| Field         | Value                                                                                               |
| ------------- | --------------------------------------------------------------------------------------------------- |
| Priority      | P2                                                                                                  |
| Type          | Positive, edge                                                                                      |
| Technique     | Equivalence classes                                                                                 |
| Covers        | Checkout information form                                                                           |
| Preconditions | `standard_user` is signed in. The cart holds the Backpack. The information step of checkout is open |
| Test data     | The table below, one test per row                                                                   |
| Runs          | 4 per browser                                                                                       |
| Tags          | `@p2`                                                                                               |
| Automated in  | `tests/checkout/validation.spec.js`                                                                 |

| Row                                                    | First name | Last name     | Postal code |
| ------------------------------------------------------ | ---------- | ------------- | ----------- |
| Canada, accents and a hyphen, postal code with a space | Émilie     | Côté-Tremblay | K1A 0B1     |
| United States, apostrophe, five-digit ZIP code         | Mary-Jane  | O'Neil        | 10001       |
| United Kingdom, letters and digits in the postcode     | Zoë        | Smith Jr.     | SW1A 1AA    |
| Saudi Arabia, Arabic letters                           | أحمد       | سمير          | 12271       |

| Step | Action                                         | Expected result                   |
| ---- | ---------------------------------------------- | --------------------------------- |
| 1    | Enter the values of the row and press Continue | The page Checkout: Overview opens |

These rows guard the fix of DEF-04: rejecting blank input must not reject a space inside a real value, such as a Canadian postal code.

### TC-CHK-10 The order cannot be finished before the customer details are entered

| Field         | Value                                                     |
| ------------- | --------------------------------------------------------- |
| Priority      | P2                                                        |
| Type          | Negative, edge                                            |
| Technique     | Error guessing                                            |
| Covers        | Order of the checkout steps                               |
| Preconditions | `standard_user` is signed in. The cart holds the Backpack |
| Test data     | Address `/checkout-step-two.html`                         |
| Runs          | 1 per browser                                             |
| Tags          | `@p2` `@negative` `@defect`                               |
| Known defect  | DEF-11                                                    |
| Automated in  | `tests/checkout/navigation.spec.js`                       |

| Step | Action                                                                | Expected result                                                                        |
| ---- | --------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| 1    | Type the address of the overview without passing the information step | A checkout page opens                                                                  |
| 2    | Look for Finish                                                       | No Finish button is offered, so the order cannot be completed without customer details |

### TC-CHK-11 Pressing Enter in the last field continues to the overview

| Field         | Value                                                                                               |
| ------------- | --------------------------------------------------------------------------------------------------- |
| Priority      | P2                                                                                                  |
| Type          | Positive, edge                                                                                      |
| Technique     | Error guessing                                                                                      |
| Covers        | Enter key in the checkout form                                                                      |
| Preconditions | `standard_user` is signed in. The cart holds the Backpack. The information step of checkout is open |
| Test data     | Ahmed, Samir, 12271                                                                                 |
| Runs          | 1 per browser                                                                                       |
| Tags          | `@p2` `@defect`                                                                                     |
| Known defect  | DEF-12                                                                                              |
| Automated in  | `tests/checkout/validation.spec.js`                                                                 |

| Step | Action                               | Expected result                                                                 |
| ---- | ------------------------------------ | ------------------------------------------------------------------------------- |
| 1    | Fill the three fields                | The postal code field shows 12271                                               |
| 2    | Press Enter in the postal code field | Checkout: Overview opens, as with Continue. The sign-in form also accepts Enter |

## Menu and footer

### TC-NAV-01 The menu opens and closes, and its entries lead to the right places

| Field         | Value                                               |
| ------------- | --------------------------------------------------- |
| Priority      | P2                                                  |
| Type          | Positive                                            |
| Technique     | Use case                                            |
| Covers        | Side menu                                           |
| Preconditions | `standard_user` is signed in. The cart page is open |
| Test data     | None                                                |
| Runs          | 1 per browser                                       |
| Tags          | `@p2`                                               |
| Automated in  | `tests/navigation/menu.spec.js`                     |

| Step | Action                            | Expected result                                                                                 |
| ---- | --------------------------------- | ----------------------------------------------------------------------------------------------- |
| 1    | Open the menu                     | Exactly five entries, in this order: All Items, Dynamic Catalog, About, Logout, Reset App State |
| 2    | Look at About                     | It points to `https://saucelabs.com/`                                                           |
| 3    | Press Dynamic Catalog             | Lazy Load, Spinner and Slider appear below it, eight entries in all                             |
| 4    | Close the menu                    | The menu is hidden                                                                              |
| 5    | Open the menu and press All Items | The catalogue opens                                                                             |

### TC-NAV-02 Reset App State empties the cart and restores every button

| Field         | Value                                                                  |
| ------------- | ---------------------------------------------------------------------- |
| Priority      | P2                                                                     |
| Type          | Positive                                                               |
| Technique     | State transition                                                       |
| Covers        | Reset App State                                                        |
| Preconditions | `standard_user` is signed in. The cart is empty. The catalogue is open |
| Test data     | Sauce Labs Backpack and Sauce Labs Bike Light                          |
| Runs          | 1 per browser                                                          |
| Tags          | `@p2` `@defect`                                                        |
| Known defect  | DEF-05                                                                 |
| Automated in  | `tests/navigation/menu.spec.js`                                        |

| Step | Action                              | Expected result            |
| ---- | ----------------------------------- | -------------------------- |
| 1    | Add the Backpack and the Bike Light | The badge shows 2          |
| 2    | Choose Reset App State in the menu  | No badge                   |
| 3    | Look at the six product buttons     | Every one says Add to cart |

### TC-NAV-03 The footer links and the copyright line are right

| Field         | Value                                                                     |
| ------------- | ------------------------------------------------------------------------- |
| Priority      | P2                                                                        |
| Type          | Positive                                                                  |
| Technique     | Data comparison                                                           |
| Covers        | Footer                                                                    |
| Preconditions | `standard_user` is signed in                                              |
| Test data     | The three links below, one test each, and one test for the copyright line |
| Runs          | 4 per browser                                                             |
| Tags          | `@p2`                                                                     |
| Automated in  | `tests/navigation/footer.spec.js`                                         |

| Link     | Address                                        |
| -------- | ---------------------------------------------- |
| X        | `https://x.com/saucelabs`                      |
| Facebook | `https://www.facebook.com/saucelabs`           |
| LinkedIn | `https://www.linkedin.com/company/sauce-labs/` |

| Step | Action                                                                                          | Expected result                                                                       |
| ---- | ----------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| 1    | Open the catalogue and look at the link of the row                                              | Its text and address are as in the table, it opens in a new tab and sends no referrer |
| 2    | Extra test. Set the page clock to the year 2031, open the catalogue and read the copyright line | © 2031 Sauce Labs. All Rights Reserved. Terms of Service \| Privacy Policy            |

The test checks where the links point without loading the third-party sites. Setting the clock to another year proves that the copyright year follows the clock.

## Users

### TC-USR-01 The purchase path works for both healthy users

| Field         | Value                                                        |
| ------------- | ------------------------------------------------------------ |
| Priority      | P1 (smoke for `standard_user`)                               |
| Type          | Positive                                                     |
| Technique     | Equivalence classes                                          |
| Covers        | Sign-in to order confirmation, per user                      |
| Preconditions | Signed out                                                   |
| Test data     | `standard_user` and `performance_glitch_user`, one test each |
| Runs          | 2 per browser                                                |
| Tags          | `@p1` `@smoke` (standard_user)                               |
| Automated in  | `tests/users/healthy-users.spec.js`                          |

| Step | Action                                | Expected result                                                              |
| ---- | ------------------------------------- | ---------------------------------------------------------------------------- |
| 1    | Sign in as the user of the row        | The catalogue opens (after about five seconds for `performance_glitch_user`) |
| 2    | Add the Backpack and open the cart    | One line with the Backpack                                                   |
| 3    | Check out with valid customer details | Total: $32.39                                                                |
| 4    | Press Finish                          | Thank you for your order!                                                    |

### TC-USR-02 The same checks catch the three faulty users

| Field         | Value                                                                                                       |
| ------------- | ----------------------------------------------------------------------------------------------------------- |
| Priority      | P2                                                                                                          |
| Type          | Positive, defect detection                                                                                  |
| Technique     | Seeded defects                                                                                              |
| Covers        | Users that break on purpose                                                                                 |
| Preconditions | Signed out                                                                                                  |
| Test data     | The table below, one test per row, plus a control test that runs every check for `standard_user` and passes |
| Runs          | 9 per browser                                                                                               |
| Tags          | `@p2` `@defect` (the eight faulty-user rows)                                                                |
| Known defect  | DEF-07, DEF-08, DEF-09                                                                                      |
| Automated in  | `tests/users/faulty-users.spec.js`                                                                          |

| User           | Check                                  | Known defect |
| -------------- | -------------------------------------- | ------------ |
| `problem_user` | every product shows its own image      | DEF-07       |
| `problem_user` | Name (Z to A) reorders the list        | DEF-07       |
| `problem_user` | every product can be added to the cart | DEF-07       |
| `problem_user` | the last name can be typed at checkout | DEF-07       |
| `error_user`   | sorting works without an error dialog  | DEF-08       |
| `error_user`   | Finish completes the order             | DEF-08       |
| `visual_user`  | catalogue prices match the price list  | DEF-09       |
| `visual_user`  | every product shows its own image      | DEF-09       |

| Step | Action                                                                                                                       | Expected result                                                 |
| ---- | ---------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------- |
| 1    | Sign in as the user of the row and do what the check needs first, for example put the Backpack in the cart and open checkout | The catalogue opens with six products and the preparation works |
| 2    | Run the check of the row                                                                                                     | The check passes, as it does for `standard_user`                |

These users are broken by design. The point is to prove that the suite notices a broken build, not to report the demo users as news.

### TC-USR-03 Sign-in reaches the catalogue within 2 seconds

| Field         | Value                                                                                                            |
| ------------- | ---------------------------------------------------------------------------------------------------------------- |
| Priority      | P2                                                                                                               |
| Type          | Positive, performance                                                                                            |
| Technique     | Threshold check                                                                                                  |
| Covers        | Time from pressing Login to the first product on screen                                                          |
| Preconditions | Signed out                                                                                                       |
| Test data     | `standard_user` and `performance_glitch_user`, one test each. The budget can be changed with `SIGN_IN_BUDGET_MS` |
| Runs          | 2 per browser                                                                                                    |
| Tags          | `@p2` `@defect` (performance_glitch_user)                                                                        |
| Known defect  | DEF-10                                                                                                           |
| Automated in  | `tests/users/speed.spec.js`                                                                                      |

| Step | Action                                                                                              | Expected result                                                 |
| ---- | --------------------------------------------------------------------------------------------------- | --------------------------------------------------------------- |
| 1    | Enter the user name and password, press Login and measure the time until the first product is drawn | 2 seconds or less. The measured time is written into the report |

Only the `performance_glitch_user` row fails, on purpose: it takes about five seconds.

## Accessibility and phone

### TC-ACC-01 No WCAG 2.2 A or AA violation is detected

| Field         | Value                                                                                 |
| ------------- | ------------------------------------------------------------------------------------- |
| Priority      | P3                                                                                    |
| Type          | Positive, accessibility                                                               |
| Technique     | Automated scan with axe                                                               |
| Covers        | Every page type of the shop                                                           |
| Preconditions | `standard_user` is signed in, except on the sign-in page                              |
| Test data     | The ten pages below, one test per page. Rules: WCAG 2.0, 2.1 and 2.2, levels A and AA |
| Runs          | 10 per browser                                                                        |
| Tags          | `@p3` `@a11y` `@defect` (the two rows with a known defect)                            |
| Known defect  | DEF-14, DEF-15                                                                        |
| Automated in  | `tests/quality/accessibility.spec.js`                                                 |

| Page                      | Known defect | Rule that fails |
| ------------------------- | ------------ | --------------- |
| sign-in page              |              |                 |
| catalogue                 |              |                 |
| product page              |              |                 |
| cart                      |              |                 |
| checkout information      |              |                 |
| checkout overview         |              |                 |
| checkout complete         |              |                 |
| Dynamic Catalog Spinner   |              |                 |
| Dynamic Catalog Lazy Load | DEF-14       | color-contrast  |
| Dynamic Catalog Slider    | DEF-15       | target-size     |

| Step | Action                    | Expected result                                                |
| ---- | ------------------------- | -------------------------------------------------------------- |
| 1    | Reach the page of the row | The page has finished loading                                  |
| 2    | Scan it with axe          | No violation. The list of violations is attached to the report |

On the two pages with a known defect, only the rule named in the table may fail. Any other violation there fails the test. A scan cannot judge everything. For example, it cannot tell whether the shop can be used with the keyboard alone. TC-ACC-02 covers that.

### TC-ACC-02 A purchase can be made with the keyboard only

| Field         | Value                                                                                                                 |
| ------------- | --------------------------------------------------------------------------------------------------------------------- |
| Priority      | P3                                                                                                                    |
| Type          | Positive, accessibility                                                                                               |
| Technique     | Use case                                                                                                              |
| Covers        | Tab and Enter on every page of the purchase path                                                                      |
| Preconditions | Test 1 starts signed out. Tests 2 to 5 start signed in as `standard_user`, tests 3 to 5 with the Backpack in the cart |
| Test data     | Five tests, one per page of the path                                                                                  |
| Runs          | 5 on Chromium and on Firefox                                                                                          |
| Tags          | `@p3` `@a11y` `@defect` (test 2)                                                                                      |
| Known defect  | DEF-13                                                                                                                |
| Automated in  | `tests/quality/accessibility.spec.js`                                                                                 |

| Step | Action                                                                                             | Expected result                        |
| ---- | -------------------------------------------------------------------------------------------------- | -------------------------------------- |
| 1    | Test 1. On the sign-in page, Tab to each field, type, press Enter                                  | The catalogue opens                    |
| 2    | Test 2. Tab to Add to cart of the Backpack, press Enter, then Tab to the cart icon and press Enter | The badge shows 1, then the cart opens |
| 3    | Test 3. In the cart, Tab to Checkout and press Enter                                               | The information step opens             |
| 4    | Test 4. Tab through the three fields typing the details, Tab to Continue, press Enter              | The overview opens                     |
| 5    | Test 5. On the overview, Tab to Finish and press Enter                                             | Thank you for your order!              |

Safari moves the focus only between form fields unless the user turns on full keyboard access, so this case runs on Chromium and Firefox. Test 2 fails today: the cart icon never receives the focus.

### TC-MOB-01 The purchase path works on a phone-sized screen

| Field         | Value                                                                              |
| ------------- | ---------------------------------------------------------------------------------- |
| Priority      | P3                                                                                 |
| Type          | Positive, responsive                                                               |
| Technique     | Use case                                                                           |
| Covers        | The shop at phone width                                                            |
| Preconditions | `standard_user` is signed in. The cart is empty. iPhone 15 screen, 393 pixels wide |
| Test data     | Sauce Labs Backpack, valid customer details                                        |
| Runs          | 1, on the phone project                                                            |
| Tags          | `@p3` `@mobile`                                                                    |
| Automated in  | `tests/quality/phone.spec.js`                                                      |

| Step | Action                             | Expected result                                                         |
| ---- | ---------------------------------- | ----------------------------------------------------------------------- |
| 1    | Open the catalogue                 | The page is no wider than the phone screen, so nothing scrolls sideways |
| 2    | Add the Backpack and open the cart | The badge shows 1 and the cart shows the Backpack                       |
| 3    | Check out and press Finish         | Total: $32.39, then Thank you for your order!                           |
