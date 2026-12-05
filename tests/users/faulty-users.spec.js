// @ts-check
import { test, expect, expectDefect } from '../../src/fixtures/test.js';
import { CUSTOMER } from '../../src/data/checkout.js';
import { MESSAGES, TITLES } from '../../src/data/messages.js';
import {
  PRODUCT_LIST,
  PRODUCTS,
  priceOf,
  SORT_OPTIONS,
  sortedColumn,
} from '../../src/data/products.js';
import { PASSWORD, USERS } from '../../src/data/users.js';

// The shop has users that break on purpose. Running checks that pass for standard_user
// against them proves that the suite notices a broken build.

/* eslint-disable playwright/no-standalone-expect -- the checks below are shared by the
   faulty-user tests and the standard_user control test, and only ever run inside a test. */

test.use({ user: null });

const Z_TO_A = SORT_OPTIONS[1];

/**
 * @typedef {{ page: import('@playwright/test').Page,
 *   inventoryPage: import('../../src/pages/InventoryPage.js').InventoryPage,
 *   cartPage: import('../../src/pages/CartPage.js').CartPage,
 *   checkoutInfoPage: import('../../src/pages/CheckoutInfoPage.js').CheckoutInfoPage,
 *   overviewPage: import('../../src/pages/CheckoutOverviewPage.js').CheckoutOverviewPage,
 *   completePage: import('../../src/pages/CheckoutCompletePage.js').CheckoutCompletePage }} Pages
 * @typedef {{ prepare: (pages: Pages) => Promise<void>, verify: (pages: Pages) => Promise<void> }} Check
 */

/** Nothing to prepare: the check starts on the catalogue. */
const onTheCatalogue = async () => {};

/**
 * Each check has a part that must work for every user (prepare) and the part under test (verify).
 * @satisfies {Record<string, Check>}
 */
const CHECKS = {
  'every product shows its own image': {
    prepare: onTheCatalogue,
    async verify({ inventoryPage }) {
      for (const product of PRODUCT_LIST) {
        await expect(inventoryPage.image(product)).toHaveAttribute(
          'src',
          new RegExp(product.image),
        );
      }
    },
  },

  'Name (Z to A) reorders the list': {
    prepare: onTheCatalogue,
    async verify({ inventoryPage }) {
      await inventoryPage.sortBy(Z_TO_A);
      await expect(inventoryPage.itemNames).toHaveText(sortedColumn(Z_TO_A));
    },
  },

  'every product can be added to the cart': {
    prepare: onTheCatalogue,
    async verify({ inventoryPage }) {
      for (const product of PRODUCT_LIST) await inventoryPage.add(product);
      await expect(inventoryPage.header.cartBadge).toHaveText(String(PRODUCT_LIST.length));
    },
  },

  'the last name can be typed at checkout': {
    async prepare({ inventoryPage, cartPage, checkoutInfoPage }) {
      await inventoryPage.add(PRODUCTS.backpack);
      await inventoryPage.header.openCart();
      await cartPage.checkout();
      await expect(checkoutInfoPage.title).toHaveText(TITLES.information);
    },
    async verify({ checkoutInfoPage }) {
      await checkoutInfoPage.enterDetails(CUSTOMER);
      await expect(checkoutInfoPage.lastName).toHaveValue(CUSTOMER.lastName);
    },
  },

  'sorting works without an error dialog': {
    prepare: onTheCatalogue,
    async verify({ page, inventoryPage }) {
      /** @type {string[]} */
      const dialogs = [];
      page.on('dialog', (dialog) => {
        dialogs.push(dialog.message());
        void dialog.dismiss();
      });
      await inventoryPage.sortBy(Z_TO_A);
      // Soft, so the dialog is reported as well when the order is wrong.
      await expect.soft(inventoryPage.itemNames).toHaveText(sortedColumn(Z_TO_A));
      expect(dialogs, 'error dialogs while sorting').toEqual([]);
    },
  },

  'Finish completes the order': {
    async prepare({ inventoryPage, cartPage, checkoutInfoPage, overviewPage }) {
      await inventoryPage.add(PRODUCTS.backpack);
      await inventoryPage.header.openCart();
      await cartPage.checkout();
      await checkoutInfoPage.submit(CUSTOMER);
      await expect(overviewPage.title).toHaveText(TITLES.overview);
    },
    async verify({ overviewPage, completePage }) {
      await overviewPage.finish();
      await expect(completePage.thankYou).toHaveText(MESSAGES.orderComplete);
    },
  },

  'catalogue prices match the price list': {
    prepare: onTheCatalogue,
    async verify({ inventoryPage }) {
      await expect(inventoryPage.itemPrices).toHaveText(PRODUCT_LIST.map(priceOf));
    },
  },
};

/** @type {{ user: import('../../src/data/users.js').User, check: keyof typeof CHECKS, defect: import('../../src/data/defects.js').DefectId }[]} */
const FAULTY_USER_CHECKS = [
  { user: USERS.problem, check: 'every product shows its own image', defect: 'DEF-07' },
  { user: USERS.problem, check: 'Name (Z to A) reorders the list', defect: 'DEF-07' },
  { user: USERS.problem, check: 'every product can be added to the cart', defect: 'DEF-07' },
  { user: USERS.problem, check: 'the last name can be typed at checkout', defect: 'DEF-07' },
  { user: USERS.error, check: 'sorting works without an error dialog', defect: 'DEF-08' },
  { user: USERS.error, check: 'Finish completes the order', defect: 'DEF-08' },
  { user: USERS.visual, check: 'catalogue prices match the price list', defect: 'DEF-09' },
  { user: USERS.visual, check: 'every product shows its own image', defect: 'DEF-09' },
];

for (const row of FAULTY_USER_CHECKS) {
  test(
    `TC-USR-02 ${row.user.username}: ${row.check}`,
    { tag: ['@p2', '@defect'] },
    async ({
      page,
      loginPage,
      inventoryPage,
      cartPage,
      checkoutInfoPage,
      overviewPage,
      completePage,
    }) => {
      const pages = { page, inventoryPage, cartPage, checkoutInfoPage, overviewPage, completePage };
      const check = CHECKS[row.check];

      await test.step(`1. Sign in as ${row.user.username}`, async () => {
        await loginPage.open();
        await loginPage.signIn(row.user.username, PASSWORD);
        await expect(inventoryPage.title).toHaveText(TITLES.inventory);
        await expect(inventoryPage.items).toHaveCount(PRODUCT_LIST.length);
        await check.prepare(pages);
      });

      await test.step(`2. Check that ${row.check}`, async () => {
        expectDefect(row.defect);
        await check.verify(pages);
      });
    },
  );
}

test(
  'TC-USR-02 the same checks pass for standard_user',
  { tag: ['@p2'] },
  async ({
    page,
    loginPage,
    inventoryPage,
    cartPage,
    checkoutInfoPage,
    overviewPage,
    completePage,
  }) => {
    const pages = { page, inventoryPage, cartPage, checkoutInfoPage, overviewPage, completePage };

    for (const [name, check] of Object.entries(CHECKS)) {
      await test.step(name, async () => {
        await loginPage.open();
        await loginPage.signIn(USERS.standard.username, PASSWORD);
        await expect(inventoryPage.title).toHaveText(TITLES.inventory);
        await check.prepare(pages);
        await check.verify(pages);
        await page.context().clearCookies();
        await page.evaluate(() => localStorage.clear());
      });
    }
  },
);
