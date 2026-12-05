// @ts-check
import { test, expect } from '../../src/fixtures/test.js';
import { signInRequired, TITLES } from '../../src/data/messages.js';

test(
  'TC-AUTH-04 after logout, Back and the direct address do not reopen the shop',
  {
    tag: ['@p1', '@security'],
  },
  async ({ page, inventoryPage, loginPage }) => {
    await test.step('1. Open the catalogue as a signed-in user', async () => {
      await inventoryPage.open();
      await expect(inventoryPage.title).toHaveText(TITLES.inventory);
    });

    await test.step('2. Log out from the menu', async () => {
      await inventoryPage.menu.logout();
      await expect(loginPage.loginButton).toBeVisible();
    });

    await test.step('3. Press the browser Back button', async () => {
      await page.goBack();
      await expect(loginPage.error).toHaveText(signInRequired('/inventory.html'));
      await expect(inventoryPage.items).toHaveCount(0);
    });

    await test.step('4. Type the address of the catalogue', async () => {
      await inventoryPage.open();
      await expect(loginPage.error).toHaveText(signInRequired('/inventory.html'));
    });
  },
);

test(
  'TC-AUTH-04 when the session ends, the next click leads to the sign-in page',
  {
    tag: ['@p1', '@security'],
  },
  async ({ context, inventoryPage, loginPage }) => {
    await test.step('1. Open the catalogue as a signed-in user', async () => {
      await inventoryPage.open();
      await expect(inventoryPage.title).toHaveText(TITLES.inventory);
    });

    await test.step('2. The session ends', async () => {
      // The session cookie expires after ten minutes. Removing it has the same effect, at once.
      await context.clearCookies();
    });

    await test.step('3. Click the cart icon', async () => {
      await inventoryPage.header.openCart();
      await expect(loginPage.error).toHaveText(signInRequired('/cart.html'));
      await expect(loginPage.loginButton).toBeVisible();
    });
  },
);
