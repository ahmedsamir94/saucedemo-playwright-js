// @ts-check
import { test, expect, expectDefect } from '../../src/fixtures/test.js';
import { RECEIPT_BASKET } from '../../src/data/baskets.js';
import { CUSTOMER, INTERNATIONAL_CUSTOMERS } from '../../src/data/checkout.js';
import { priceOf, productsFor } from '../../src/data/products.js';
import { formatMoney, orderTotals } from '../../src/utils/money.js';
import { readPdfLines } from '../../src/utils/receipt.js';

// The receipt prints the moment of the order. The page clock is fixed to one moment and
// the time zone to UTC, so the file name and the date line are known in advance.
const ORDER_TIME = new Date('2026-12-05T10:30:45Z');
const RECEIPT_FILE = 'swag-labs-order-2026-12-05_10-30-45.pdf';
const ORDER_DATE_LINE = 'Order Date December 5, 2026 at 10:30 AM';

test.use({ timezoneId: 'UTC' });

test.beforeEach(async ({ page }) => {
  await page.clock.setFixedTime(ORDER_TIME);
});

/**
 * @typedef {object} OrderPages
 * @property {(keys: readonly import('../../src/data/products.js').ProductKey[]) => Promise<void>} cartWith
 * @property {import('../../src/pages/CheckoutInfoPage.js').CheckoutInfoPage} checkoutInfoPage
 * @property {import('../../src/pages/CheckoutOverviewPage.js').CheckoutOverviewPage} overviewPage
 * @property {import('../../src/pages/CheckoutCompletePage.js').CheckoutCompletePage} completePage
 */

/**
 * Places an order, downloads its PDF receipt and returns the file name and the lines of text.
 * @param {readonly import('../../src/data/products.js').ProductKey[]} basket
 * @param {import('../../src/data/checkout.js').Customer} customer
 * @param {OrderPages} pages
 * @param {import('@playwright/test').TestInfo} testInfo
 */
async function orderAndReadReceipt(basket, customer, pages, testInfo) {
  await pages.cartWith(basket);
  await pages.checkoutInfoPage.open();
  await pages.checkoutInfoPage.submit(customer);
  await pages.overviewPage.finish();
  await pages.completePage.thankYou.waitFor();
  const download = await pages.completePage.downloadReceipt();
  const file = testInfo.outputPath(download.suggestedFilename());
  await download.saveAs(file);
  await testInfo.attach('receipt', { path: file, contentType: 'application/pdf' });
  return { fileName: download.suggestedFilename(), lines: await readPdfLines(file) };
}

/** @param {{ receiptDefect?: string }} customer */
const defectTags = (customer) => (customer.receiptDefect ? ['@defect'] : []);

test(
  'TC-CHK-08 the PDF receipt shows the same products, amounts and customer as the order',
  {
    tag: ['@p3'],
  },
  async ({ cartWith, checkoutInfoPage, overviewPage, completePage }, testInfo) => {
    const pages = { cartWith, checkoutInfoPage, overviewPage, completePage };
    const products = productsFor(RECEIPT_BASKET);
    const totals = orderTotals(products);

    const receipt =
      await test.step('1. Order the Onesie and the Fleece Jacket, then generate the PDF receipt', () =>
        orderAndReadReceipt(RECEIPT_BASKET, CUSTOMER, pages, testInfo));

    await test.step('2. The file is named after the moment of the order', async () => {
      expect(receipt.fileName).toBe(RECEIPT_FILE);
    });

    await test.step('3. The receipt shows the order date and the customer', async () => {
      expect(receipt.lines).toContain('Order Receipt');
      expect(receipt.lines).toContain(ORDER_DATE_LINE);
      expect(receipt.lines).toContain(`${CUSTOMER.firstName} ${CUSTOMER.lastName}`);
      expect(receipt.lines).toContain(CUSTOMER.postalCode);
    });

    await test.step('4. Each product is listed with its price', async () => {
      for (const product of products) {
        expect(receipt.lines).toContain(`${product.name} ${priceOf(product)}`);
      }
    });

    await test.step('5. Item total, tax and total are right and printed with two decimals', async () => {
      // Each line must match exactly, so an amount with rounding noise would fail here.
      expect(receipt.lines).toContain(`Item total ${formatMoney(totals.itemTotal)}`);
      expect(receipt.lines).toContain(`Tax ${formatMoney(totals.tax)}`);
      expect(receipt.lines).toContain(`Total ${formatMoney(totals.total)}`);
    });
  },
);

for (const customer of INTERNATIONAL_CUSTOMERS) {
  test(
    `TC-CHK-08 the receipt prints the customer as typed: ${customer.title}`,
    {
      tag: ['@p3', ...defectTags(customer)],
    },
    async ({ cartWith, checkoutInfoPage, overviewPage, completePage }, testInfo) => {
      const pages = { cartWith, checkoutInfoPage, overviewPage, completePage };

      const receipt =
        await test.step('1. Order the Backpack as this customer, then generate the PDF receipt', () =>
          orderAndReadReceipt(['backpack'], customer, pages, testInfo));

      await test.step('2. The receipt prints the postal code and the name as typed', async () => {
        expect(receipt.lines).toContain(customer.postalCode);
        expectDefect(customer.receiptDefect);
        expect(receipt.lines).toContain(`${customer.firstName} ${customer.lastName}`);
      });
    },
  );
}
