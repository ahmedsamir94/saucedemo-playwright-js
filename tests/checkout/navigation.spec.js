// @ts-check
import { test, expect, expectDefect } from '../../src/fixtures/test.js';
import { CUSTOMER } from '../../src/data/checkout.js';
import { TITLES } from '../../src/data/messages.js';

test(
  'TC-CHK-06 cancel on the information step returns to the cart and keeps it',
  {
    tag: ['@p1'],
  },
  async ({ cartWith, cartPage, checkoutInfoPage }) => {
    await test.step('1. Open checkout with two products in the cart', async () => {
      await cartWith(['backpack', 'bikeLight']);
      await cartPage.open();
      await cartPage.checkout();
      await expect(checkoutInfoPage.title).toHaveText(TITLES.information);
    });

    await test.step('2. Cancel: the cart opens with both products', async () => {
      await checkoutInfoPage.cancel();
      await expect(cartPage.title).toHaveText(TITLES.cart);
      await expect(cartPage.items).toHaveCount(2);
      await expect(cartPage.header.cartBadge).toHaveText('2');
    });
  },
);

test(
  'TC-CHK-06 cancel on the overview returns to the catalogue and keeps the cart',
  {
    tag: ['@p1'],
  },
  async ({ cartWith, cartPage, checkoutInfoPage, overviewPage, inventoryPage }) => {
    await test.step('1. Reach the overview with two products in the cart', async () => {
      await cartWith(['backpack', 'bikeLight']);
      await cartPage.open();
      await cartPage.checkout();
      await checkoutInfoPage.submit(CUSTOMER);
      await expect(overviewPage.title).toHaveText(TITLES.overview);
    });

    await test.step('2. Cancel: the catalogue opens and the cart still holds both', async () => {
      await overviewPage.cancel();
      await expect(inventoryPage.title).toHaveText(TITLES.inventory);
      await expect(inventoryPage.header.cartBadge).toHaveText('2');
    });
  },
);

test(
  'TC-CHK-07 checkout is not offered while the cart is empty',
  {
    tag: ['@p1', '@negative', '@defect'],
  },
  async ({ cartPage }) => {
    await test.step('1. Open the empty cart', async () => {
      await cartPage.open();
      await expect(cartPage.title).toHaveText(TITLES.cart);
      await expect(cartPage.items).toHaveCount(0);
    });

    await test.step('2. No Checkout button can be pressed', async () => {
      expectDefect('DEF-03');
      await expect(cartPage.enabledCheckoutButton).toHaveCount(0);
    });
  },
);

test(
  'TC-CHK-10 the order cannot be finished before the customer details are entered',
  {
    tag: ['@p2', '@negative', '@defect'],
  },
  async ({ cartWith, overviewPage }) => {
    await test.step('1. With a product in the cart, open the overview by its address', async () => {
      await cartWith(['backpack']);
      await overviewPage.open();
      await expect(overviewPage.title).toBeVisible();
    });

    await test.step('2. No Finish button is offered', async () => {
      expectDefect('DEF-11');
      await expect(overviewPage.finishButton).toHaveCount(0);
    });
  },
);
