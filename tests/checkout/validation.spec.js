// @ts-check
import { test, expect, expectDefect } from '../../src/fixtures/test.js';
import {
  BLANK_CUSTOMER,
  CUSTOMER,
  INTERNATIONAL_CUSTOMERS,
  MISSING_FIELDS,
} from '../../src/data/checkout.js';
import { MESSAGES, TITLES } from '../../src/data/messages.js';

test.beforeEach(async ({ cartWith, checkoutInfoPage }) => {
  await cartWith(['backpack']);
  await checkoutInfoPage.open();
  await expect(checkoutInfoPage.title).toHaveText(TITLES.information);
});

for (const row of MISSING_FIELDS) {
  test(
    `TC-CHK-04 missing customer details: ${row.title}`,
    {
      tag: ['@p1', '@negative'],
    },
    async ({ checkoutInfoPage }) => {
      await checkoutInfoPage.submit(row.customer);

      await expect(checkoutInfoPage.error).toHaveText(row.message);
      await expect(checkoutInfoPage.title).toHaveText(TITLES.information);
    },
  );
}

test(
  'TC-CHK-04 missing customer details: closing the message clears the field marks',
  {
    tag: ['@p1', '@negative'],
  },
  async ({ checkoutInfoPage }) => {
    await test.step('1. Continue with an empty form', async () => {
      await checkoutInfoPage.continueButton.click();
      await expect(checkoutInfoPage.error).toHaveText(MESSAGES.firstNameRequired);
      await expect(checkoutInfoPage.errorIcons).toHaveCount(3);
    });

    await test.step('2. Close the message: the message and the three marks are gone', async () => {
      await checkoutInfoPage.closeErrorButton.click();
      await expect(checkoutInfoPage.error).toBeHidden();
      await expect(checkoutInfoPage.errorIcons).toHaveCount(0);
    });
  },
);

test(
  'TC-CHK-05 blank spaces are not accepted as name or postal code',
  {
    tag: ['@p2', '@negative', '@defect'],
  },
  async ({ checkoutInfoPage }) => {
    await checkoutInfoPage.submit(BLANK_CUSTOMER);

    expectDefect('DEF-04');
    await expect(checkoutInfoPage.error).toHaveText(MESSAGES.firstNameRequired);
  },
);

for (const customer of INTERNATIONAL_CUSTOMERS) {
  test(
    `TC-CHK-09 valid customer details are accepted: ${customer.title}`,
    {
      tag: ['@p2'],
    },
    async ({ checkoutInfoPage, overviewPage }) => {
      await checkoutInfoPage.submit(customer);

      await expect(overviewPage.title).toHaveText(TITLES.overview);
    },
  );
}

test(
  'TC-CHK-11 pressing Enter in the last field continues to the overview',
  {
    tag: ['@p2', '@defect'],
  },
  async ({ checkoutInfoPage, overviewPage }) => {
    await test.step('1. Fill the three fields', async () => {
      await checkoutInfoPage.enterDetails(CUSTOMER);
      await expect(checkoutInfoPage.postalCode).toHaveValue(CUSTOMER.postalCode);
    });

    await test.step('2. Press Enter in the postal code field: the overview opens', async () => {
      await checkoutInfoPage.postalCode.press('Enter');
      expectDefect('DEF-12');
      await expect(overviewPage.title).toHaveText(TITLES.overview);
    });
  },
);
