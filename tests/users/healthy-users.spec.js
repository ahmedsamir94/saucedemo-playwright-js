// @ts-check
import { test, expect } from '../../src/fixtures/test.js';
import { CUSTOMER } from '../../src/data/checkout.js';
import { MESSAGES, TITLES } from '../../src/data/messages.js';
import { PRODUCTS } from '../../src/data/products.js';
import { PASSWORD, USERS } from '../../src/data/users.js';

test.use({ user: null });

const HEALTHY_USERS = [
  { user: USERS.standard, tags: ['@smoke'], slow: false, signInTimeout: 5_000 },
  // This user waits about five seconds after Login on purpose.
  { user: USERS.performanceGlitch, tags: [], slow: true, signInTimeout: 15_000 },
];

for (const row of HEALTHY_USERS) {
  test(
    `TC-USR-01 the purchase path works for ${row.user.username}`,
    { tag: ['@p1', ...row.tags] },
    async ({
      loginPage,
      inventoryPage,
      cartPage,
      checkoutInfoPage,
      overviewPage,
      completePage,
    }) => {
      test.slow(row.slow, 'This user is slow on purpose, so the test gets more time');

      await test.step(`1. Sign in as ${row.user.username}`, async () => {
        await loginPage.open();
        await loginPage.signIn(row.user.username, PASSWORD);
        await expect(inventoryPage.title).toHaveText(TITLES.inventory, {
          timeout: row.signInTimeout,
        });
      });

      await test.step('2. Add the Backpack and open the cart', async () => {
        await inventoryPage.add(PRODUCTS.backpack);
        await inventoryPage.header.openCart();
        await expect(cartPage.itemNames).toHaveText([PRODUCTS.backpack.name]);
      });

      await test.step('3. Check out with valid customer details', async () => {
        await cartPage.checkout();
        await checkoutInfoPage.submit(CUSTOMER);
        await expect(overviewPage.total).toHaveText('Total: $32.39');
      });

      await test.step('4. Finish: the order is confirmed', async () => {
        await overviewPage.finish();
        await expect(completePage.thankYou).toHaveText(MESSAGES.orderComplete);
      });
    },
  );
}
