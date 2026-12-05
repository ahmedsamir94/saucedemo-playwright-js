// @ts-check
import { test, expect } from '../../src/fixtures/test.js';
import { PRODUCT_LIST, SORT_OPTIONS, sortedColumn } from '../../src/data/products.js';

const DEFAULT_SORT = SORT_OPTIONS[0];

for (const [index, option] of SORT_OPTIONS.entries()) {
  // Each option is chosen after a different one, so the list really has to be reordered.
  const other = SORT_OPTIONS[(index + 1) % SORT_OPTIONS.length];

  test(`TC-CAT-02 sorting by ${option.label}`, { tag: ['@p1'] }, async ({ inventoryPage }) => {
    await test.step('1. Open the catalogue: the default sort is Name (A to Z)', async () => {
      await inventoryPage.open();
      await expect(inventoryPage.activeSort).toHaveText(DEFAULT_SORT.label);
      await expect(inventoryPage.itemNames).toHaveText(sortedColumn(DEFAULT_SORT));
    });

    await test.step(`2. Choose another option first: ${other.label}`, async () => {
      await inventoryPage.sortBy(other);
      await expect(inventoryPage.activeSort).toHaveText(other.label);
    });

    await test.step(`3. Choose ${option.label}: the list is ordered by ${option.field}`, async () => {
      await inventoryPage.sortBy(option);
      await expect(inventoryPage.activeSort).toHaveText(option.label);
      await expect(inventoryPage.column(option.field)).toHaveText(sortedColumn(option));
      await expect(inventoryPage.items).toHaveCount(PRODUCT_LIST.length);
    });
  });
}
