// @ts-check
import { test, expect } from '../../src/fixtures/test.js';
import { CUSTOMER } from '../../src/data/checkout.js';
import { MESSAGES, TITLES } from '../../src/data/messages.js';
import { PRODUCTS, priceOf } from '../../src/data/products.js';

test(
  'TC-CHK-01 complete purchase of one product',
  { tag: ['@p1', '@smoke'] },
  async ({ inventoryPage, cartPage, checkoutInfoPage, overviewPage, completePage }) => {
    const product = PRODUCTS.backpack;

    await test.step('1. Add the Backpack from the catalogue', async () => {
      await inventoryPage.open();
      await inventoryPage.add(product);
      await expect(inventoryPage.header.cartBadge).toHaveText('1');
    });

    await test.step('2. Open the cart', async () => {
      await inventoryPage.header.openCart();
      await expect(cartPage.itemNames).toHaveText([product.name]);
      await expect(cartPage.quantities).toHaveText(['1']);
      await expect(cartPage.itemPrices).toHaveText([priceOf(product)]);
    });

    await test.step('3. Press Checkout, enter the customer details, press Continue', async () => {
      await cartPage.checkout();
      await checkoutInfoPage.submit(CUSTOMER);
      await expect(overviewPage.title).toHaveText(TITLES.overview);
    });

    await test.step('4. Read the overview', async () => {
      await expect(overviewPage.itemNames).toHaveText([product.name]);
      await expect(overviewPage.paymentInfo).toHaveText(MESSAGES.payment);
      await expect(overviewPage.shippingInfo).toHaveText(MESSAGES.shipping);
      await expect(overviewPage.itemTotal).toHaveText('Item total: $29.99');
      await expect(overviewPage.tax).toHaveText('Tax: $2.40');
      await expect(overviewPage.total).toHaveText('Total: $32.39');
    });

    await test.step('5. Press Finish', async () => {
      await overviewPage.finish();
      await expect(completePage.thankYou).toHaveText(MESSAGES.orderComplete);
      await expect(completePage.dispatchText).toHaveText(MESSAGES.orderDispatched);
    });

    await test.step('6. Look at the badge, then press Back Home', async () => {
      await expect(completePage.header.cartBadge).toBeHidden();
      await completePage.backHome();
      await expect(inventoryPage.title).toHaveText(TITLES.inventory);
      await expect(inventoryPage.header.cartBadge).toBeHidden();
    });
  },
);
