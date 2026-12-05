// @ts-check
import { test, expect, expectDefect } from '../../src/fixtures/test.js';
import { ALL_BASKETS, NAMED_BASKETS } from '../../src/data/baskets.js';
import { CUSTOMER } from '../../src/data/checkout.js';
import { PRODUCTS, productsFor } from '../../src/data/products.js';
import { centsFromLabel, formatMoney, MONEY_LABEL, orderTotals } from '../../src/utils/money.js';

const SWEEP_REASON =
  'The arithmetic does not depend on the browser, so the sweep over all 63 baskets runs once, on Chromium';

for (const basket of NAMED_BASKETS) {
  test(
    `TC-CHK-02 tax and total: ${basket.title}`,
    { tag: ['@p1'] },
    async ({ cartWith, cartPage, checkoutInfoPage, overviewPage }) => {
      await test.step('1. Put the basket in the cart and go to the overview', async () => {
        await cartWith(basket.products);
        await cartPage.open();
        await cartPage.checkout();
        await checkoutInfoPage.submit(CUSTOMER);
      });

      await test.step('2. The overview lists every product of the basket', async () => {
        await expect(overviewPage.itemNames).toHaveText(
          basket.products.map((k) => PRODUCTS[k].name),
        );
      });

      await test.step(`3. Tax is ${basket.tax} and Total is ${basket.total}`, async () => {
        await expect(overviewPage.tax).toHaveText(`Tax: ${basket.tax}`);
        await expect(overviewPage.total).toHaveText(`Total: ${basket.total}`);
      });

      await test.step(`4. The item total amounts to ${basket.itemTotal}`, async () => {
        // The amount is compared as a number here. How it is printed is TC-CHK-03.
        await expect
          .poll(async () => formatMoney(centsFromLabel(await overviewPage.itemTotal.innerText())))
          .toBe(basket.itemTotal);
      });
    },
  );
}

/** @typedef {import('../../src/data/products.js').ProductKey[]} Basket */

/**
 * Opens the overview for one basket and returns the three amounts as printed.
 * @param {Basket} basket
 * @param {{ cartWith: (keys: Basket) => Promise<void>,
 *   checkoutInfoPage: import('../../src/pages/CheckoutInfoPage.js').CheckoutInfoPage,
 *   overviewPage: import('../../src/pages/CheckoutOverviewPage.js').CheckoutOverviewPage }} pages
 */
async function overviewAmounts(basket, { cartWith, checkoutInfoPage, overviewPage }) {
  await cartWith(basket);
  await checkoutInfoPage.open();
  await checkoutInfoPage.submit(CUSTOMER);
  await overviewPage.finishButton.waitFor();
  return overviewPage.amounts();
}

/** @param {Basket} basket */
const basketName = (basket) =>
  productsFor(basket)
    .map((product) => product.name)
    .join(' + ');

/**
 * Amounts that differ from what the basket costs. The item total is compared as a number.
 * @param {Basket} basket
 * @param {{ itemTotal: string, tax: string, total: string }} shown
 */
function wrongAmounts(basket, shown) {
  const expected = orderTotals(productsFor(basket));
  return [
    centsFromLabel(shown.itemTotal) === expected.itemTotal ? '' : shown.itemTotal,
    shown.tax === `Tax: ${formatMoney(expected.tax)}` ? '' : shown.tax,
    shown.total === `Total: ${formatMoney(expected.total)}` ? '' : shown.total,
  ]
    .filter(Boolean)
    .map((amount) => `${basketName(basket)}: ${amount}`);
}

/**
 * The basket and its item total when the total is not printed as money with two decimals.
 * @param {Basket} basket
 * @param {{ itemTotal: string }} shown
 */
function wrongMoneyFormat(basket, shown) {
  const expected = formatMoney(orderTotals(productsFor(basket)).itemTotal);
  return MONEY_LABEL.test(shown.itemTotal)
    ? []
    : [{ basket, text: `${basketName(basket)}: "${shown.itemTotal}", expected ${expected}` }];
}

/**
 * A basket worth showing in the report: the first one printed wrongly, or the first of all.
 * @param {{ basket: Basket }[]} wrong
 */
const basketToShow = (wrong) => (wrong.length > 0 ? wrong[0].basket : ALL_BASKETS[0]);

test(
  'TC-CHK-02 tax and total: all 63 baskets',
  { tag: ['@p1'] },
  async ({ browserName, cartWith, checkoutInfoPage, overviewPage }) => {
    test.skip(browserName !== 'chromium', SWEEP_REASON);
    test.setTimeout(180_000);
    expect(ALL_BASKETS).toHaveLength(63);
    const wrong = [];

    for (const basket of ALL_BASKETS) {
      const shown = await overviewAmounts(basket, { cartWith, checkoutInfoPage, overviewPage });
      wrong.push(...wrongAmounts(basket, shown));
    }

    expect(wrong, 'baskets with a wrong amount').toEqual([]);
  },
);

test(
  'TC-CHK-03 the item total is printed as money with two decimals, for all 63 baskets',
  {
    tag: ['@p1', '@defect'],
  },
  async ({ browserName, cartWith, checkoutInfoPage, overviewPage }) => {
    test.skip(browserName !== 'chromium', SWEEP_REASON);
    test.setTimeout(180_000);
    const pages = { cartWith, checkoutInfoPage, overviewPage };
    /** @type {{ basket: Basket, text: string }[]} */
    const wrong = [];

    for (const basket of ALL_BASKETS) {
      wrong.push(...wrongMoneyFormat(basket, await overviewAmounts(basket, pages)));
    }

    // Open one affected basket again, so the screenshot in the report shows the defect.
    await overviewAmounts(basketToShow(wrong), pages);

    expectDefect('DEF-01');
    expect(
      wrong.map((entry) => entry.text),
      `${wrong.length} of ${ALL_BASKETS.length} baskets`,
    ).toEqual([]);
  },
);
