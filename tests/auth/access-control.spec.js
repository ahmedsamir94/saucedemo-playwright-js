// @ts-check
import { test, expect } from '../../src/fixtures/test.js';
import { PROTECTED_PAGES } from '../../src/data/routes.js';

test.use({ user: null });

for (const target of PROTECTED_PAGES) {
  test(
    `TC-AUTH-03 a signed-out visitor cannot open the ${target.title}`,
    {
      tag: ['@p1', '@negative', '@security'],
    },
    async ({ page, loginPage }) => {
      await page.goto(target.path);

      await expect(page).toHaveURL((url) => url.pathname === '/');
      await expect(loginPage.error).toHaveText(target.message);
      await expect(loginPage.loginButton).toBeVisible();
    },
  );
}
