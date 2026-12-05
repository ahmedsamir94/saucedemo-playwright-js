// @ts-check
import { test, expect } from '../../src/fixtures/test.js';
import { TITLES } from '../../src/data/messages.js';
import { PRODUCT_LIST, priceOf } from '../../src/data/products.js';
import { InventoryPage } from '../../src/pages/InventoryPage.js';

test(
  'TC-CAT-01 the catalogue lists the six products with name, description, price and button',
  {
    tag: ['@p1', '@smoke'],
  },
  async ({ inventoryPage }) => {
    await test.step('1. Open the catalogue', async () => {
      await inventoryPage.open();
      await expect(inventoryPage.title).toHaveText(TITLES.inventory);
    });

    await test.step('2. Six products are listed, A to Z', async () => {
      await expect(inventoryPage.itemNames).toHaveText(PRODUCT_LIST.map((product) => product.name));
    });

    await test.step('3. Each product shows its description, price and Add to cart', async () => {
      for (const product of PRODUCT_LIST) {
        const card = inventoryPage.item(product);
        await expect(card.getByTestId('inventory-item-desc')).toHaveText(product.description);
        await expect(card.getByTestId('inventory-item-price')).toHaveText(priceOf(product));
        await expect(inventoryPage.addButton(product)).toHaveText('Add to cart');
      }
    });
  },
);

test(
  'TC-CAT-04 every product shows its own image and the image loads',
  {
    tag: ['@p1'],
  },
  async ({ inventoryPage }) => {
    await inventoryPage.open();
    await expect(inventoryPage.items).toHaveCount(PRODUCT_LIST.length);

    for (const product of PRODUCT_LIST) {
      await test.step(product.name, async () => {
        const image = inventoryPage.image(product);
        await expect(image).toHaveAttribute('alt', product.name);
        await expect(image).toHaveAttribute('src', new RegExp(product.image));
        await expect.poll(() => InventoryPage.isLoaded(image)).toBe(true);
      });
    }
  },
);
