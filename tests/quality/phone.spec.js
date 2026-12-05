// @ts-check
import { test, expect } from '../../src/fixtures/test.js';
import { CUSTOMER } from '../../src/data/checkout.js';
import { MESSAGES, TITLES } from '../../src/data/messages.js';
import { PRODUCTS } from '../../src/data/products.js';

// Runs on the phone project only (iPhone 15 screen), see playwright.config.js.
test(
  'TC-MOB-01 the purchase path works on a phone-sized screen',
  {
    tag: ['@p3', '@mobile'],
  },
  async ({ page, inventoryPage, cartPage, checkoutInfoPage, overviewPage, completePage }) => {
    await test.step('1. Open the catalogue: it fits the screen width', async () => {
      await inventoryPage.open();
      await expect(inventoryPage.title).toHaveText(TITLES.inventory);
      // Compared with the width of the phone itself, in case the browser zooms out to fit.
      const phoneWidth = page.viewportSize()?.width ?? 0;
      await expect
        .poll(() => page.evaluate(() => document.documentElement.scrollWidth))
        .toBeLessThanOrEqual(phoneWidth);
    });

    await test.step('2. Add the Backpack and open the cart', async () => {
      await inventoryPage.add(PRODUCTS.backpack);
      await expect(inventoryPage.header.cartBadge).toHaveText('1');
      await inventoryPage.header.openCart();
      await expect(cartPage.itemNames).toHaveText([PRODUCTS.backpack.name]);
    });

    await test.step('3. Check out and finish', async () => {
      await cartPage.checkout();
      await checkoutInfoPage.submit(CUSTOMER);
      await expect(overviewPage.total).toHaveText('Total: $32.39');
      await overviewPage.finish();
      await expect(completePage.thankYou).toHaveText(MESSAGES.orderComplete);
    });
  },
);
