// @ts-check
import { test, expect } from '../../src/fixtures/test.js';
import { MESSAGES, TITLES } from '../../src/data/messages.js';
import { PASSWORD, USERS } from '../../src/data/users.js';

test.use({ user: null });

/** @type {{ title: string, submitWith: 'button' | 'enter', tags: string[] }[]} */
const SUBMIT_WAYS = [
  { title: 'with the Login button', submitWith: 'button', tags: ['@smoke'] },
  { title: 'with the Enter key', submitWith: 'enter', tags: [] },
];

for (const way of SUBMIT_WAYS) {
  test(
    `TC-AUTH-01 a valid user signs in ${way.title}`,
    { tag: ['@p1', ...way.tags] },
    async ({ page, loginPage, inventoryPage }) => {
      await test.step('1. Open the sign-in page', async () => {
        await loginPage.open();
        await expect(page).toHaveTitle(TITLES.browserTab);
      });

      await test.step('2. The password field hides what is typed', async () => {
        await expect(loginPage.password).toHaveAttribute('type', 'password');
      });

      await test.step(`3. Sign in as standard_user ${way.title}: the catalogue opens`, async () => {
        await loginPage.signIn(USERS.standard.username, PASSWORD, way.submitWith);
        await expect(page).toHaveURL(/\/inventory\.html$/);
        await expect(inventoryPage.title).toHaveText(TITLES.inventory);
        await expect(inventoryPage.items).toHaveCount(6);
      });
    },
  );
}

test(
  'TC-AUTH-05 the sign-in error can be closed and the field marks go with it',
  {
    tag: ['@p2', '@negative'],
  },
  async ({ loginPage }) => {
    await test.step('1. Sign in with a wrong password', async () => {
      await loginPage.open();
      await loginPage.signIn(USERS.standard.username, 'wrong_password');
    });

    await test.step('2. The message and a mark on both fields are shown', async () => {
      await expect(loginPage.error).toHaveText(MESSAGES.noMatch);
      await expect(loginPage.errorIcons).toHaveCount(2);
      await expect(loginPage.username).toContainClass('error');
      await expect(loginPage.password).toContainClass('error');
    });

    await test.step('3. Close the message', async () => {
      await loginPage.closeErrorButton.click();
    });

    await test.step('4. The message and both marks are gone', async () => {
      await expect(loginPage.error).toBeHidden();
      await expect(loginPage.errorIcons).toHaveCount(0);
      await expect(loginPage.username).not.toContainClass('error');
      await expect(loginPage.password).not.toContainClass('error');
    });
  },
);
