// @ts-check
import { test, expect, expectDefect } from '../../src/fixtures/test.js';
import { CUSTOMER } from '../../src/data/checkout.js';
import { MESSAGES, TITLES } from '../../src/data/messages.js';
import { PRODUCTS } from '../../src/data/products.js';
import { PASSWORD, USERS } from '../../src/data/users.js';
import { wcagViolations } from '../../src/utils/accessibility.js';
import { tabTo } from '../../src/utils/keyboard.js';

/**
 * @typedef {object} ReachFixtures
 * @property {import('../../src/pages/InventoryPage.js').InventoryPage} inventoryPage
 * @property {import('../../src/pages/ProductPage.js').ProductPage} productPage
 * @property {import('../../src/pages/CartPage.js').CartPage} cartPage
 * @property {import('../../src/pages/CheckoutInfoPage.js').CheckoutInfoPage} checkoutInfoPage
 * @property {import('../../src/pages/CheckoutOverviewPage.js').CheckoutOverviewPage} overviewPage
 * @property {import('../../src/pages/CheckoutCompletePage.js').CheckoutCompletePage} completePage
 * @property {import('../../src/pages/DynamicCatalogPage.js').DynamicCatalogPage} dynamicCatalogPage
 * @property {(keys: import('../../src/data/products.js').ProductKey[]) => Promise<void>} cartWith
 */

/**
 * Pages scanned while signed in, and how to reach each one.
 * A page with a known defect names the axe rule that defect breaks. Any other rule must still pass there.
 * @type {{ name: string, reach: (f: ReachFixtures) => Promise<void>, tags?: string[], defect?: import('../../src/data/defects.js').DefectId, knownRule?: string }[]}
 */
const SIGNED_IN_PAGES = [
  {
    name: 'catalogue',
    reach: async ({ inventoryPage }) => {
      await inventoryPage.open();
      await expect(inventoryPage.items).toHaveCount(6);
    },
  },
  {
    name: 'product page',
    reach: async ({ productPage }) => {
      await productPage.open(PRODUCTS.backpack.id);
      await expect(productPage.name).toHaveText(PRODUCTS.backpack.name);
    },
  },
  {
    name: 'cart',
    reach: async ({ cartWith, cartPage }) => {
      await cartWith(['backpack']);
      await cartPage.open();
      await expect(cartPage.items).toHaveCount(1);
    },
  },
  {
    name: 'checkout information',
    reach: async ({ cartWith, checkoutInfoPage }) => {
      await cartWith(['backpack']);
      await checkoutInfoPage.open();
      await expect(checkoutInfoPage.title).toHaveText(TITLES.information);
    },
  },
  {
    name: 'checkout overview',
    reach: async ({ cartWith, checkoutInfoPage, overviewPage }) => {
      await cartWith(['backpack']);
      await checkoutInfoPage.open();
      await checkoutInfoPage.submit(CUSTOMER);
      await expect(overviewPage.title).toHaveText(TITLES.overview);
    },
  },
  {
    name: 'checkout complete',
    reach: async ({ cartWith, checkoutInfoPage, overviewPage, completePage }) => {
      await cartWith(['backpack']);
      await checkoutInfoPage.open();
      await checkoutInfoPage.submit(CUSTOMER);
      await overviewPage.finish();
      await expect(completePage.thankYou).toHaveText(MESSAGES.orderComplete);
    },
  },
  {
    name: 'Dynamic Catalog Spinner',
    reach: async ({ dynamicCatalogPage }) => {
      await dynamicCatalogPage.open('spinner');
      await expect(dynamicCatalogPage.spinnerNames).toHaveCount(6);
    },
  },
  {
    name: 'Dynamic Catalog Lazy Load',
    tags: ['@defect'],
    defect: 'DEF-14',
    knownRule: 'color-contrast',
    reach: async ({ dynamicCatalogPage }) => {
      await dynamicCatalogPage.open('lazy-load');
      await expect(dynamicCatalogPage.lazyCards).toHaveCount(8);
    },
  },
  {
    name: 'Dynamic Catalog Slider',
    tags: ['@defect'],
    defect: 'DEF-15',
    knownRule: 'target-size',
    reach: async ({ dynamicCatalogPage }) => {
      await dynamicCatalogPage.open('slider');
      await expect(dynamicCatalogPage.sliderDots).toHaveCount(6);
    },
  },
];

test.describe('signed out', () => {
  test.use({ user: null });

  test(
    'TC-ACC-01 no WCAG 2.2 A or AA violation: sign-in page',
    {
      tag: ['@p3', '@a11y'],
    },
    async ({ page, loginPage }, testInfo) => {
      await loginPage.open();
      await expect(loginPage.loginButton).toBeVisible();

      const violations = await wcagViolations(page, testInfo);
      expect(violations.map((violation) => violation.summary)).toEqual([]);
    },
  );
});

for (const target of SIGNED_IN_PAGES) {
  test(
    `TC-ACC-01 no WCAG 2.2 A or AA violation: ${target.name}`,
    {
      tag: ['@p3', '@a11y', ...(target.tags ?? [])],
    },
    async (
      {
        page,
        inventoryPage,
        productPage,
        cartPage,
        checkoutInfoPage,
        overviewPage,
        completePage,
        dynamicCatalogPage,
        cartWith,
      },
      testInfo,
    ) => {
      await target.reach({
        inventoryPage,
        productPage,
        cartPage,
        checkoutInfoPage,
        overviewPage,
        completePage,
        dynamicCatalogPage,
        cartWith,
      });

      const violations = await wcagViolations(page, testInfo);
      const otherRules = violations.filter((violation) => violation.rule !== target.knownRule);
      expect(
        otherRules.map((violation) => violation.summary),
        'violations other than the known defect',
      ).toEqual([]);

      expectDefect(target.defect);
      expect(violations.map((violation) => violation.summary)).toEqual([]);
    },
  );
}

test.describe('keyboard only', () => {
  test.skip(
    ({ browserName }) => browserName === 'webkit',
    'Safari moves the focus only between form fields unless the user turns on full keyboard access, so this case runs on Chromium and Firefox',
  );

  test.describe('signed out', () => {
    test.use({ user: null });

    test(
      'TC-ACC-02 keyboard only: sign in with Tab, typing and Enter',
      {
        tag: ['@p3', '@a11y'],
      },
      async ({ page, loginPage, inventoryPage }) => {
        await loginPage.open();
        expect(await tabTo(page, loginPage.username), 'user name field reached with Tab').toBe(
          true,
        );
        await page.keyboard.type(USERS.standard.username);
        expect(await tabTo(page, loginPage.password), 'password field reached with Tab').toBe(true);
        await page.keyboard.type(PASSWORD);
        await page.keyboard.press('Enter');

        await expect(inventoryPage.title).toHaveText(TITLES.inventory);
      },
    );
  });

  test(
    'TC-ACC-02 keyboard only: add a product and open the cart',
    {
      tag: ['@p3', '@a11y', '@defect'],
    },
    async ({ page, inventoryPage, cartPage }) => {
      await test.step('1. Tab to Add to cart of the Backpack and press Enter', async () => {
        await inventoryPage.open();
        const reached = await tabTo(page, inventoryPage.addButton(PRODUCTS.backpack));
        expect(reached, 'Add to cart reached with Tab').toBe(true);
        await page.keyboard.press('Enter');
        await expect(inventoryPage.header.cartBadge).toHaveText('1');
      });

      await test.step('2. Tab to the cart icon and press Enter', async () => {
        const reached = await tabTo(page, inventoryPage.header.cartLink);
        expectDefect('DEF-13');
        expect(reached, 'cart icon reached with Tab').toBe(true);
        await page.keyboard.press('Enter');
        await expect(cartPage.title).toHaveText(TITLES.cart);
      });
    },
  );

  test(
    'TC-ACC-02 keyboard only: start checkout from the cart',
    {
      tag: ['@p3', '@a11y'],
    },
    async ({ page, cartWith, cartPage, checkoutInfoPage }) => {
      await cartWith(['backpack']);
      await cartPage.open();
      expect(await tabTo(page, cartPage.checkoutButton), 'Checkout reached with Tab').toBe(true);
      await page.keyboard.press('Enter');

      await expect(checkoutInfoPage.title).toHaveText(TITLES.information);
    },
  );

  test(
    'TC-ACC-02 keyboard only: fill the customer details and continue',
    {
      tag: ['@p3', '@a11y'],
    },
    async ({ page, cartWith, checkoutInfoPage, overviewPage }) => {
      await cartWith(['backpack']);
      await checkoutInfoPage.open();
      expect(await tabTo(page, checkoutInfoPage.firstName), 'first name reached with Tab').toBe(
        true,
      );
      await page.keyboard.type(CUSTOMER.firstName);
      await page.keyboard.press('Tab');
      await page.keyboard.type(CUSTOMER.lastName);
      await page.keyboard.press('Tab');
      await page.keyboard.type(CUSTOMER.postalCode);
      expect(await tabTo(page, checkoutInfoPage.continueButton), 'Continue reached with Tab').toBe(
        true,
      );
      await page.keyboard.press('Enter');

      await expect(overviewPage.title).toHaveText(TITLES.overview);
    },
  );

  test(
    'TC-ACC-02 keyboard only: finish the order from the overview',
    {
      tag: ['@p3', '@a11y'],
    },
    async ({ page, cartWith, checkoutInfoPage, overviewPage, completePage }) => {
      await cartWith(['backpack']);
      await checkoutInfoPage.open();
      await checkoutInfoPage.submit(CUSTOMER);
      await expect(overviewPage.title).toHaveText(TITLES.overview);
      expect(await tabTo(page, overviewPage.finishButton), 'Finish reached with Tab').toBe(true);
      await page.keyboard.press('Enter');

      await expect(completePage.thankYou).toHaveText(MESSAGES.orderComplete);
    },
  );
});
