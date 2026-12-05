// @ts-check
import { test, expect, expectDefect } from '../../src/fixtures/test.js';
import { PASSWORD, USERS } from '../../src/data/users.js';

test.use({ user: null });

/** Time a customer should wait at most from pressing Login to seeing the catalogue. */
const BUDGET_MS = Number(process.env.SIGN_IN_BUDGET_MS ?? 2_000);

/** @type {{ user: import('../../src/data/users.js').User, tags: string[], defect?: import('../../src/data/defects.js').DefectId }[]} */
const ROWS = [
  { user: USERS.standard, tags: [] },
  { user: USERS.performanceGlitch, tags: ['@defect'], defect: 'DEF-10' },
];

for (const row of ROWS) {
  test(
    `TC-USR-03 sign-in reaches the catalogue within ${BUDGET_MS / 1000} s: ${row.user.username}`,
    {
      tag: ['@p2', ...row.tags],
    },
    async ({ loginPage, inventoryPage }, testInfo) => {
      await loginPage.open();
      await loginPage.fillCredentials(row.user.username, PASSWORD);

      const started = Date.now();
      await loginPage.loginButton.click();
      // waitFor() returns as soon as the first product is drawn, so the time is not rounded up.
      await inventoryPage.items.first().waitFor({ timeout: 15_000 });
      const elapsed = Date.now() - started;
      testInfo.annotations.push({ type: 'measured', description: `${elapsed} ms` });

      expectDefect(row.defect);
      expect(elapsed, `sign-in took ${elapsed} ms`).toBeLessThanOrEqual(BUDGET_MS);
    },
  );
}
