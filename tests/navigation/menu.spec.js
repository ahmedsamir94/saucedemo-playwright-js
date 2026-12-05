// @ts-check
import { test, expect, expectDefect } from '../../src/fixtures/test.js';
import { TITLES } from '../../src/data/messages.js';
import { PRODUCT_LIST, PRODUCTS } from '../../src/data/products.js';
import { ABOUT_URL, MENU_ENTRIES, MENU_ENTRIES_EXPANDED } from '../../src/data/routes.js';

test(
  'TC-NAV-01 the menu opens and closes, and its entries lead to the right places',
  {
    tag: ['@p2'],
  },
  async ({ cartPage, inventoryPage }) => {
    const menu = cartPage.menu;

    await test.step('1. Open the menu on the cart page: five entries', async () => {
      await cartPage.open();
      await menu.open();
      await expect(menu.panel).toHaveAttribute('aria-hidden', 'false');
      await expect(menu.links).toHaveText(MENU_ENTRIES);
    });

    await test.step('2. About points to the Sauce Labs site', async () => {
      await expect(menu.about).toHaveAttribute('href', ABOUT_URL);
    });

    await test.step('3. Dynamic Catalog opens three more entries below it', async () => {
      await menu.dynamicCatalog.click();
      await expect(menu.links).toHaveText(MENU_ENTRIES_EXPANDED);
    });

    await test.step('4. Close the menu', async () => {
      await menu.close();
      await expect(menu.panel).toHaveAttribute('aria-hidden', 'true');
    });

    await test.step('5. All Items returns to the catalogue', async () => {
      await menu.open();
      await menu.allItems.click();
      await expect(inventoryPage.title).toHaveText(TITLES.inventory);
    });
  },
);

test(
  'TC-NAV-02 Reset App State empties the cart and restores every button',
  {
    tag: ['@p2', '@defect'],
  },
  async ({ inventoryPage }) => {
    await test.step('1. Add the Backpack and the Bike Light', async () => {
      await inventoryPage.open();
      await inventoryPage.add(PRODUCTS.backpack);
      await inventoryPage.add(PRODUCTS.bikeLight);
      await expect(inventoryPage.header.cartBadge).toHaveText('2');
      await expect(inventoryPage.cartButtons).toHaveCount(PRODUCT_LIST.length);
    });

    await test.step('2. Choose Reset App State in the menu: the cart is empty', async () => {
      await inventoryPage.menu.resetAppState();
      await expect(inventoryPage.header.cartBadge).toBeHidden();
    });

    await test.step('3. Every product offers Add to cart again', async () => {
      expectDefect('DEF-05');
      await expect(inventoryPage.cartButtons).toHaveText(PRODUCT_LIST.map(() => 'Add to cart'));
    });
  },
);
