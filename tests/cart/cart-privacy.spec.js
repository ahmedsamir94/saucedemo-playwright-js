// @ts-check
import { test, expect, expectDefect } from '../../src/fixtures/test.js';
import { TITLES } from '../../src/data/messages.js';
import { PRODUCTS } from '../../src/data/products.js';
import { PASSWORD, USERS } from '../../src/data/users.js';

test.use({ user: null });

test(
  'TC-CART-06 after logout, the next user starts with an empty cart',
  {
    tag: ['@p1', '@security', '@defect'],
  },
  async ({ loginPage, inventoryPage, cartPage }) => {
    await test.step('1. standard_user signs in and adds the Backpack', async () => {
      await loginPage.open();
      await loginPage.signIn(USERS.standard.username, PASSWORD);
      await inventoryPage.add(PRODUCTS.backpack);
      await expect(inventoryPage.header.cartBadge).toHaveText('1');
    });

    await test.step('2. standard_user logs out', async () => {
      await inventoryPage.menu.logout();
      await expect(loginPage.loginButton).toBeVisible();
    });

    await test.step('3. A second user signs in on the same browser', async () => {
      await loginPage.signIn(USERS.performanceGlitch.username, PASSWORD);
      // performance_glitch_user waits about five seconds after Login on purpose.
      await expect(inventoryPage.title).toHaveText(TITLES.inventory, { timeout: 15_000 });
      await expect(inventoryPage.items).toHaveCount(6);
    });

    await test.step("4. The second user's cart is empty", async () => {
      expectDefect('DEF-02');
      await expect(inventoryPage.header.cartBadge).toBeHidden();
      await inventoryPage.header.openCart();
      await expect(cartPage.items).toHaveCount(0);
    });
  },
);
