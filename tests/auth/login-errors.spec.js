// @ts-check
import { test, expect } from '../../src/fixtures/test.js';
import { WRONG_SIGN_INS } from '../../src/data/users.js';

// These tests start signed out. By default the fixture signs in standard_user.
test.use({ user: null });

for (const row of WRONG_SIGN_INS) {
  test(
    `TC-AUTH-02 wrong sign-in shows its message: ${row.title}`,
    { tag: ['@p1', '@negative'] },
    async ({ loginPage }) => {
      await test.step('1. Open the sign-in page', async () => {
        await loginPage.open();
        await expect(loginPage.loginButton).toBeVisible();
      });

      await test.step('2. Enter the user name and password of the row, press Login', async () => {
        await loginPage.signIn(row.username, row.password);
        await expect(loginPage.error).toHaveText(row.message);
        await expect(loginPage.loginButton).toBeVisible();
      });
    },
  );
}
