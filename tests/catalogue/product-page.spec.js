// @ts-check
import { test, expect, expectDefect } from '../../src/fixtures/test.js';
import { TITLES } from '../../src/data/messages.js';
import { PRODUCT_LIST, priceOf, UNKNOWN_PRODUCT_ID } from '../../src/data/products.js';

for (const product of PRODUCT_LIST) {
  const productAddress = new RegExp(`/inventory-item\\.html\\?id=${product.id}$`);

  test(
    `TC-CAT-03 product page of ${product.name}`,
    { tag: ['@p1'] },
    async ({ page, inventoryPage, productPage }) => {
      await test.step('1. Open the product from its name', async () => {
        await inventoryPage.open();
        await inventoryPage.openProductByName(product);
        await expect(page).toHaveURL(productAddress);
        await expect(productPage.backButton).toBeVisible();
      });

      await test.step('2. The page shows the same name, description, price and image', async () => {
        await expect(productPage.name).toHaveText(product.name);
        await expect(productPage.description).toHaveText(product.description);
        await expect(productPage.price).toHaveText(priceOf(product));
        await expect(productPage.image).toHaveAttribute('alt', product.name);
        await expect(productPage.image).toHaveAttribute('src', new RegExp(product.image));
        await expect(productPage.addButton).toBeVisible();
      });

      await test.step('3. Back to products returns to the catalogue', async () => {
        await productPage.backToProducts();
        await expect(inventoryPage.title).toHaveText(TITLES.inventory);
      });

      await test.step('4. Open the same product from its image', async () => {
        await inventoryPage.openProductByImage(product);
        await expect(page).toHaveURL(productAddress);
        await expect(productPage.backButton).toBeVisible();
        await expect(productPage.name).toHaveText(product.name);
      });
    },
  );
}

test(
  'TC-CAT-07 a product number that does not exist is not offered for sale',
  {
    tag: ['@p2', '@negative', '@defect'],
  },
  async ({ productPage }) => {
    await test.step('1. Open the product page with a number that does not exist', async () => {
      await productPage.open(UNKNOWN_PRODUCT_ID);
      await expect(productPage.backButton).toBeVisible();
    });

    await test.step('2. No Add to cart button is offered', async () => {
      expectDefect('DEF-06');
      await expect(productPage.addButton).toHaveCount(0);
    });
  },
);
