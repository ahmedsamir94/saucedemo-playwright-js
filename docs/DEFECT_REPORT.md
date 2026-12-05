# Defect report

Sixteen defects found in the SauceDemo shop (<https://www.saucedemo.com>) on 5 December 2026, on Chromium, Firefox and WebKit unless a defect says otherwise. Each one is proved by a test, named in the summary below. `TEST_DESIGN.md`, section 6, explains how such a test is written.

DEF-07 to DEF-10 belong to the shop's demo users that are broken on purpose. They are listed because the suite has to prove it catches them, not because they are news.

## Scales

| Severity | Meaning                                                                     |
| -------- | --------------------------------------------------------------------------- |
| High     | A customer cannot complete a main task, or data reaches the wrong person    |
| Medium   | A function gives a wrong result and a customer can notice or work around it |
| Low      | Cosmetic, temporary or limited to a rare path                               |

Priority (P1 to P3) is how soon I would fix it.

## Summary

| Defect | Title                                                              | Severity | Priority  | Found by   |
| ------ | ------------------------------------------------------------------ | -------- | --------- | ---------- |
| DEF-01 | The item total shows rounding noise                                | Medium   | P1        | TC-CHK-03  |
| DEF-02 | The cart is kept after logout and shown to the next user           | High     | P1        | TC-CART-06 |
| DEF-03 | An empty cart can be checked out                                   | Medium   | P2        | TC-CHK-07  |
| DEF-04 | A blank space is accepted as name and postal code                  | Medium   | P2        | TC-CHK-05  |
| DEF-05 | Reset App State leaves Remove buttons on the page                  | Low      | P3        | TC-NAV-02  |
| DEF-06 | A product that does not exist can be added to the cart             | Medium   | P2        | TC-CAT-07  |
| DEF-07 | `problem_user`: images, sorting, cart buttons and last name broken | High     | demo user | TC-USR-02  |
| DEF-08 | `error_user`: sorting error and Finish does nothing                | High     | demo user | TC-USR-02  |
| DEF-09 | `visual_user`: wrong prices and images                             | High     | demo user | TC-USR-02  |
| DEF-10 | `performance_glitch_user`: sign-in takes about five seconds        | Medium   | demo user | TC-USR-03  |
| DEF-11 | The checkout overview opens without the customer details           | Medium   | P2        | TC-CHK-10  |
| DEF-12 | Pressing Enter in the checkout form cancels the checkout           | Medium   | P2        | TC-CHK-11  |
| DEF-13 | The cart icon cannot be reached with the keyboard                  | High     | P1        | TC-ACC-02  |
| DEF-14 | Lazy Load: the Loading text fails colour contrast                  | Low      | P3        | TC-ACC-01  |
| DEF-15 | Slider: the dots are smaller than the minimum target size          | Low      | P3        | TC-ACC-01  |
| DEF-16 | The PDF receipt prints an Arabic name as unreadable characters     | Medium   | P2        | TC-CHK-08  |

---

## DEF-01 The item total shows rounding noise

| Field    | Value                                       |
| -------- | ------------------------------------------- |
| Severity | Medium                                      |
| Priority | P1                                          |
| Found by | TC-CHK-03 (all 63 baskets, run on Chromium) |
| Status   | Open                                        |

**Steps**

1. Sign in as `standard_user`.
2. Add Sauce Labs Onesie and Sauce Labs Fleece Jacket.
3. Open the cart, press Checkout, enter any name and postal code, press Continue.

**Expected:** `Item total: $57.98`

**Actual:** `Item total: $57.980000000000004`. Tax (`$4.64`) and Total (`$62.62`) are right, and the PDF receipt prints `$57.98`.

**How far it goes:** 18 of the 63 possible baskets show noise when the products are added in the order of their numbers. Which baskets show it depends on the order of adding. Two products give the same result in any order (for example Bike Light and Fleece Jacket: `$59.980000000000004`). Three or more products give different results in a different order.

**Likely cause** (my reading of the behaviour, not of the code): the item total is the sum of the prices as binary fractions, printed without rounding. Tax and total are rounded before they are printed. The fix is to print the item total with two decimals, or better, to keep money in cents.

![Item total with rounding noise](evidence/DEF-01-item-total-noise.png)

## DEF-02 The cart is kept after logout and shown to the next user

| Field    | Value      |
| -------- | ---------- |
| Severity | High       |
| Priority | P1         |
| Found by | TC-CART-06 |
| Status   | Open       |

**Steps**

1. Sign in as `standard_user` and add the Backpack.
2. Open the menu and press Logout.
3. Sign in as another user on the same browser, for example `performance_glitch_user`.

**Expected:** the second user starts with an empty cart.

**Actual:** the badge shows 1 and the Backpack is in the second user's cart, and its button says Remove.

**Likely cause:** the cart is kept in browser storage (`cart-contents`) and logout does not clear it. On a shared computer, the next person sees what the previous one chose.

![The second user sees the first user's cart](evidence/DEF-02-cart-of-previous-user.png)

## DEF-03 An empty cart can be checked out

| Field    | Value     |
| -------- | --------- |
| Severity | Medium    |
| Priority | P2        |
| Found by | TC-CHK-07 |
| Status   | Open      |

**Steps**

1. Sign in as `standard_user` with an empty cart and open the cart.
2. Press Checkout, enter any name and postal code, press Continue, then Finish.

**Expected:** the Checkout button cannot be pressed while the cart is empty.

**Actual:** the Checkout button is enabled. The overview shows `Item total: $0`, `Tax: $0.00`, `Total: $0.00`, and Finish shows "Thank you for your order!". The item total of `$0` also lacks the two decimals.

![An order with nothing in it](evidence/DEF-03-empty-order.png)

## DEF-04 A blank space is accepted as name and postal code

| Field    | Value     |
| -------- | --------- |
| Severity | Medium    |
| Priority | P2        |
| Found by | TC-CHK-05 |
| Status   | Open      |

**Steps**

1. Sign in, put a product in the cart, press Checkout.
2. Type one space in First Name, Last Name and Zip/Postal Code, press Continue.

**Expected:** `Error: First Name is required`, and the customer stays on the form.

**Actual:** the overview opens and the order can be finished with no real customer details. The PDF receipt of such an order has an empty "Ship to" block.

**Note for the fix:** trim spaces at both ends before the check, but keep spaces inside a value. A Canadian postal code such as `K1A 0B1` has one. TC-CHK-09 guards exactly that.

## DEF-05 Reset App State leaves Remove buttons on the page

| Field    | Value     |
| -------- | --------- |
| Severity | Low       |
| Priority | P3        |
| Found by | TC-NAV-02 |
| Status   | Open      |

**Steps**

1. On the catalogue, add the Backpack and the Bike Light.
2. Open the menu and press Reset App State.

**Expected:** no badge, and every product offers Add to cart.

**Actual:** the badge is gone and the cart is empty, but the two buttons still say Remove until the page is reloaded. The chosen sort order also stays.

![Remove buttons left after the reset](evidence/DEF-05-reset-leaves-remove-buttons.png)

## DEF-06 A product that does not exist can be added to the cart

| Field    | Value     |
| -------- | --------- |
| Severity | Medium    |
| Priority | P2        |
| Found by | TC-CAT-07 |
| Status   | Open      |

**Steps**

1. Sign in and open `/inventory-item.html?id=99` (any unknown number behaves the same, also `id=6`).
2. Press Add to cart.

**Expected:** no Add to cart button, or a page that says the product does not exist.

**Actual:** a page titled ITEM NOT FOUND with the price `$√-1` and an Add to cart button. After pressing it, the badge shows 1 while the cart page lists nothing.

![A product that does not exist, for sale](evidence/DEF-06-product-that-does-not-exist.png)

## DEF-07 problem_user: images, sorting, cart buttons and last name broken

| Field    | Value                        |
| -------- | ---------------------------- |
| Severity | High                         |
| Priority | Demo user, broken on purpose |
| Found by | TC-USR-02, four checks       |
| Status   | Open by design               |

**Steps**

1. Sign in as `problem_user`.
2. Look at the pictures, choose Name (Z to A), press Add to cart on every product and click the name of the Backpack.
3. With the Backpack in the cart, press Checkout and type a first and a last name.

**Expected:** the same behaviour as for `standard_user`: each product has its own picture, the list is reordered, six products are in the cart, the Backpack page opens and both names stay in their fields.

**Actual:**

- Every product shows the same picture (`sl-404`).
- Name (Z to A) does not change the list.
- Add to cart works for three of the six products. Bolt T-Shirt, Fleece Jacket and the Red T-Shirt are not added. Remove does nothing.
- The Backpack's name opens the Fleece Jacket page.
- Text typed into Last Name lands in First Name, so checkout stops with `Error: Last Name is required`.

![The same picture for every product](evidence/DEF-07-problem-user-images.png)

## DEF-08 error_user: sorting error and Finish does nothing

| Field    | Value                        |
| -------- | ---------------------------- |
| Severity | High                         |
| Priority | Demo user, broken on purpose |
| Found by | TC-USR-02, two checks        |
| Status   | Open by design               |

**Steps**

1. Sign in as `error_user` and choose Name (Z to A).
2. Add the Backpack, open the cart, press Checkout, type a first name, a last name and a postal code, press Continue, then Finish.

**Expected:** the list is reordered without any dialog, and Finish shows "Thank you for your order!".

**Actual:**

- Choosing a sort option shows the dialog "Sorting is broken! This error has been reported to Backtrace." and the list does not change.
- Add to cart fails for Bolt T-Shirt, Fleece Jacket and the Red T-Shirt.
- The last name cannot be typed, yet checkout continues to the overview without it.
- Finish does nothing. The order is never completed.

## DEF-09 visual_user: wrong prices and images

| Field    | Value                        |
| -------- | ---------------------------- |
| Severity | High                         |
| Priority | Demo user, broken on purpose |
| Found by | TC-USR-02, two checks        |
| Status   | Open by design               |

**Steps**

1. Sign in as `visual_user` and read the prices on the catalogue. Reload and read them again.
2. Add the Backpack and compare its price in the cart.

**Expected:** the prices of the price list on every load, the same price in the cart, and each product with its own picture.

**Actual:**

- The catalogue shows different prices on every load, and they differ from the cart. In one run the Backpack read `$90.19` in the catalogue and `$29.99` in the cart.
- The Backpack shows the wrong picture.
- The cart icon and one Add to cart button are out of place.

![Prices that change on every load](evidence/DEF-09-visual-user-prices.png)

## DEF-10 performance_glitch_user: sign-in takes about five seconds

| Field    | Value                        |
| -------- | ---------------------------- |
| Severity | Medium                       |
| Priority | Demo user, broken on purpose |
| Found by | TC-USR-03                    |
| Status   | Open by design               |

**Steps**

1. On the sign-in page, enter `performance_glitch_user` and the password.
2. Press Login and measure the time until the first product is drawn.

**Expected:** 2 seconds or less, the budget of TC-USR-03.

**Actual:** about 5.1 seconds on 5 December 2026. `standard_user` takes well under one second. Sorting and Back to products also take about five seconds for this user. The test writes the measured time into the report on every run.

## DEF-11 The checkout overview opens without the customer details

| Field    | Value     |
| -------- | --------- |
| Severity | Medium    |
| Priority | P2        |
| Found by | TC-CHK-10 |
| Status   | Open      |

**Steps**

1. Sign in and put a product in the cart.
2. Without passing the information step, open `/checkout-step-two.html`.
3. Press Finish.

**Expected:** the shop sends the customer back to the information step. The order cannot be finished without a name and postal code.

**Actual:** the overview opens with Finish, and Finish completes the order with no customer details at all. The PDF receipt of such an order has no "Ship to" block.

![The overview reached directly, Finish offered](evidence/DEF-11-overview-without-details.png)

## DEF-12 Pressing Enter in the checkout form cancels the checkout

| Field    | Value     |
| -------- | --------- |
| Severity | Medium    |
| Priority | P2        |
| Found by | TC-CHK-11 |
| Status   | Open      |

**Steps**

1. Put a product in the cart and press Checkout.
2. Fill the three fields and press Enter in Zip/Postal Code.

**Expected:** the overview opens, as with Continue. The sign-in form also accepts Enter.

**Actual:** the cart page opens and the typed details are lost.

**Cause:** in the form, the Cancel button comes before Continue and has no `type` attribute, so the browser treats it as the form's submit button. Enter presses Cancel. Giving Cancel `type="button"` fixes it.

![Enter took the customer back to the cart](evidence/DEF-12-enter-goes-back-to-cart.png)

## DEF-13 The cart icon cannot be reached with the keyboard

| Field    | Value                                    |
| -------- | ---------------------------------------- |
| Severity | High                                     |
| Priority | P1                                       |
| Found by | TC-ACC-02, test 2 (Chromium and Firefox) |
| Status   | Open                                     |

**Steps**

1. Sign in and open the catalogue.
2. Press Tab repeatedly.

**Expected:** the cart icon receives the focus and Enter opens the cart (WCAG 2.2 success criterion 2.1.1 Keyboard, level A).

**Actual:** the focus moves from Open Menu to the sort list and on through the products, and never reaches the cart icon. A customer who uses only the keyboard cannot reach the cart, so they cannot buy.

**Cause:** the cart icon is a link element with `role="button"` and an accessible name, but it has neither an `href` nor a `tabindex`, so it cannot receive the focus. The automated scan does not detect this. TC-ACC-01 passes on the catalogue, which is why TC-ACC-02 exists.

## DEF-14 Lazy Load: the Loading text fails colour contrast

| Field    | Value                                |
| -------- | ------------------------------------ |
| Severity | Low                                  |
| Priority | P3                                   |
| Found by | TC-ACC-01, Dynamic Catalog Lazy Load |
| Status   | Open                                 |

**Steps**

1. Sign in, open the menu, then Dynamic Catalog, then Lazy Load.
2. Read the "Loading…" placeholders at the end of the list, or scan the page with axe.

**Expected:** a contrast of at least 4.5 to 1 between text and background (WCAG 2.2 success criterion 1.4.3, level AA).

**Actual:** the placeholders are grey `#767676` on `#f4f4f4`, 14 px normal text, a contrast of 4.12 to 1. axe rule `color-contrast`, impact serious, four elements on first load.

**Evidence:** the axe result attached to the test in the HTML report. The placeholders are replaced within moments, so a screenshot would not show them reliably.

## DEF-15 Slider: the dots are smaller than the minimum target size

| Field    | Value                             |
| -------- | --------------------------------- |
| Severity | Low                               |
| Priority | P3                                |
| Found by | TC-ACC-01, Dynamic Catalog Slider |
| Status   | Open                              |

**Steps**

1. Sign in, open the menu, then Dynamic Catalog, then Slider.
2. Measure the six dots below the product, or scan the page with axe.

**Expected:** each dot is at least 24 by 24 pixels, or has enough space around it (WCAG 2.2 success criterion 2.5.8 Target Size, level AA).

**Actual:** the dots are 10 by 10 pixels, 20 pixels apart. axe rule `target-size`, impact serious, six elements. On a phone the dots are hard to hit.

![Slider dots of 10 by 10 pixels](evidence/DEF-15-slider-dots-size.png)

## DEF-16 The PDF receipt prints an Arabic name as unreadable characters

| Field    | Value                                  |
| -------- | -------------------------------------- |
| Severity | Medium                                 |
| Priority | P2                                     |
| Found by | TC-CHK-08, the row with Arabic letters |
| Status   | Open                                   |

**Steps**

1. Sign in, put a product in the cart, press Checkout.
2. Enter the first name `أحمد`, the last name `سمير` and a postal code. Press Continue, then Finish.
3. Press Generate PDF order and open the file.

**Expected:** the "Ship to" block of the receipt shows `أحمد سمير`, as the customer typed it.

**Actual:** it shows `1JE3 /E-#`. The postal code is printed correctly. Names with accents, such as Émilie Côté-Tremblay and Zoë, are also printed correctly.

**Cause:** the PDF file uses only the fonts Helvetica and Helvetica-Bold (read from the file itself). They hold no Arabic letters. The receipt needs a font that covers the scripts its customers write in.

![The receipt with an Arabic name](evidence/DEF-16-receipt-arabic-name.png)

---

## Observations

These are not counted as defects because no rule says how the shop should behave. Each one is a question for the product owner.

| Observation                | What I saw                                                                                                                                                       |
| -------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Sort order is forgotten    | After opening a product and going back, the catalogue is sorted A to Z again                                                                                     |
| No "page not found"        | An unknown address such as `/does-not-exist.html` shows an empty page                                                                                            |
| Error status on every page | Every shop page answers with HTTP status 404 before the app draws it, also when signed in. Monitoring tools and search engines would read these pages as missing |
| Cart icon name             | The cart icon is announced as "Cart, 1 items"                                                                                                                    |
| No main heading            | No page has a level-one heading (axe best-practice rule, not a WCAG failure)                                                                                     |
