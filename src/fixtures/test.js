// @ts-check
import { test as base, expect } from '@playwright/test';
import { defectLabel } from '../data/defects.js';
import { PRODUCTS } from '../data/products.js';
import { USERS } from '../data/users.js';
import { CartPage } from '../pages/CartPage.js';
import { CheckoutCompletePage } from '../pages/CheckoutCompletePage.js';
import { CheckoutInfoPage } from '../pages/CheckoutInfoPage.js';
import { CheckoutOverviewPage } from '../pages/CheckoutOverviewPage.js';
import { DynamicCatalogPage } from '../pages/DynamicCatalogPage.js';
import { InventoryPage } from '../pages/InventoryPage.js';
import { LoginPage } from '../pages/LoginPage.js';
import { ProductPage } from '../pages/ProductPage.js';
import { CART_STORAGE_KEY, sessionCookie } from '../utils/session.js';

/**
 * @typedef {object} ShopFixtures
 * @property {import('../data/users.js').User | null} user
 *   User signed in before the test starts. Set it to null with test.use() to start signed out.
 * @property {void} session   signs the user in by setting the session cookie (automatic)
 * @property {void} evidence  screenshot of the page for every known defect (automatic)
 * @property {LoginPage} loginPage
 * @property {InventoryPage} inventoryPage
 * @property {ProductPage} productPage
 * @property {CartPage} cartPage
 * @property {CheckoutInfoPage} checkoutInfoPage
 * @property {CheckoutOverviewPage} overviewPage
 * @property {CheckoutCompletePage} completePage
 * @property {DynamicCatalogPage} dynamicCatalogPage
 * @property {(keys: readonly import('../data/products.js').ProductKey[]) => Promise<void>} cartWith
 *   Puts products in the cart the way the shop stores them, without clicking through the catalogue.
 */

/**
 * @typedef {import('@playwright/test').PlaywrightTestArgs & import('@playwright/test').PlaywrightTestOptions} BuiltInTestFixtures
 * @typedef {import('@playwright/test').PlaywrightWorkerArgs & import('@playwright/test').PlaywrightWorkerOptions} BuiltInWorkerFixtures
 */

/** @type {import('@playwright/test').Fixtures<ShopFixtures, {}, BuiltInTestFixtures, BuiltInWorkerFixtures>} */
const fixtures = {
  user: [USERS.standard, { option: true }],

  session: [
    async ({ context, user, baseURL }, use) => {
      if (user) {
        await context.addCookies([sessionCookie(user.username, /** @type {string} */ (baseURL))]);
      }
      await use();
    },
    { auto: true },
  ],

  evidence: [
    async ({ page }, use, testInfo) => {
      await use();
      if (testInfo.expectedStatus === 'failed' && testInfo.status === 'failed') {
        const screenshot = await page.screenshot({ fullPage: true }).catch(() => null);
        if (screenshot) {
          await testInfo.attach('known-defect', { body: screenshot, contentType: 'image/png' });
        }
      }
    },
    { auto: true },
  ],

  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  inventoryPage: async ({ page }, use) => {
    await use(new InventoryPage(page));
  },
  productPage: async ({ page }, use) => {
    await use(new ProductPage(page));
  },
  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },
  checkoutInfoPage: async ({ page }, use) => {
    await use(new CheckoutInfoPage(page));
  },
  overviewPage: async ({ page }, use) => {
    await use(new CheckoutOverviewPage(page));
  },
  completePage: async ({ page }, use) => {
    await use(new CheckoutCompletePage(page));
  },
  dynamicCatalogPage: async ({ page }, use) => {
    await use(new DynamicCatalogPage(page));
  },

  cartWith: async ({ page }, use) => {
    await use(async (keys) => {
      // Browser storage belongs to the shop's address, so the page must be on the shop first.
      if (!page.url().startsWith('http')) await page.goto('/');
      const ids = keys.map((key) => PRODUCTS[key].id);
      await page.evaluate(
        ([storageKey, productIds]) => localStorage.setItem(storageKey, JSON.stringify(productIds)),
        /** @type {const} */ ([CART_STORAGE_KEY, ids]),
      );
    });
  },
};

export const test = base.extend(fixtures);
export { expect };

/**
 * Says that the next assertion fails today because of a known defect.
 * Call it on the line before that assertion. Everything above the call still has to pass,
 * so a broken locator or a failed sign-in cannot hide behind the defect. The test stays
 * green while the defect is open and turns red when it is fixed.
 * @param {import('../data/defects.js').DefectId} [id] nothing happens without an id, which suits data rows
 */
export function expectDefect(id) {
  test.fail(Boolean(id), id && defectLabel(id));
}
