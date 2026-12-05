// @ts-check
import { test, expect } from '../../src/fixtures/test.js';
import { copyrightLine, FOOTER_LINKS } from '../../src/data/routes.js';

// The links point to third-party sites. The test checks where they point and how they open,
// without loading those sites.
for (const link of FOOTER_LINKS) {
  test(
    `TC-NAV-03 the footer link to ${link.name} has the right address and opens a new tab`,
    {
      tag: ['@p2'],
    },
    async ({ inventoryPage }) => {
      await inventoryPage.open();
      const anchor = inventoryPage.footer.link(link.testId);

      await expect(anchor).toHaveText(link.name);
      await expect(anchor).toHaveAttribute('href', link.href);
      await expect(anchor).toHaveAttribute('target', '_blank');
      await expect(anchor).toHaveAttribute('rel', /noreferrer/);
    },
  );
}

// The page clock is set to another year, to prove that the line follows the clock.
const A_DAY_IN_ANOTHER_YEAR = new Date('2031-06-15T12:00:00Z');

test(
  'TC-NAV-03 the footer shows the copyright line with the current year',
  {
    tag: ['@p2'],
  },
  async ({ page, inventoryPage }) => {
    await page.clock.setFixedTime(A_DAY_IN_ANOTHER_YEAR);
    await inventoryPage.open();

    await expect(inventoryPage.footer.copyright).toHaveText(
      copyrightLine(A_DAY_IN_ANOTHER_YEAR.getUTCFullYear()),
    );
  },
);
