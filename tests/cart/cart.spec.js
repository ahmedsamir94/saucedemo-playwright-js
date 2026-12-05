// @ts-check
import { test, expect } from '../../src/fixtures/test.js';
import { ADDING_ORDER } from '../../src/data/baskets.js';
import { TITLES } from '../../src/data/messages.js';
import { PRODUCTS, priceOf, productsFor } from '../../src/data/products.js';

test(
  'TC-CART-01 adding one product updates the badge, the button and the cart',
  {
    tag: ['@p1', '@smoke'],
  },
  async ({ inventoryPage, cartPage }) => {
    const product = PRODUCTS.backpack;

    await test.step('1. Open the catalogue: the cart is empty', async () => {
      await inventoryPage.open();
      await expect(inventoryPage.title).toHaveText(TITLES.inventory);
      await expect(inventoryPage.header.cartBadge).toBeHidden();
    });

    await test.step('2. Add the Backpack', async () => {
      await inventoryPage.add(product);
      await expect(inventoryPage.header.cartBadge).toHaveText('1');
      await expect(inventoryPage.removeButton(product)).toHaveText('Remove');
    });

    await test.step('3. Open the cart: one line with quantity, name, description and price', async () => {
      await inventoryPage.header.openCart();
      await expect(cartPage.title).toHaveText(TITLES.cart);
      await expect(cartPage.quantities).toHaveText(['1']);
      await expect(cartPage.itemNames).toHaveText([product.name]);
      await expect(cartPage.itemDescriptions).toHaveText([product.description]);
      await expect(cartPage.itemPrices).toHaveText([priceOf(product)]);
    });
  },
);

test(
  'TC-CART-02 adding every product counts up to six and keeps the order of adding',
  {
    tag: ['@p1'],
  },
  async ({ inventoryPage, cartPage }) => {
    const products = productsFor(ADDING_ORDER);

    await test.step('1. Add the six products one by one: the badge counts each one', async () => {
      await inventoryPage.open();
      for (const [index, product] of products.entries()) {
        await inventoryPage.add(product);
        await expect(inventoryPage.header.cartBadge).toHaveText(String(index + 1));
      }
    });

    await test.step('2. Open the cart: six lines in the order they were added', async () => {
      await inventoryPage.header.openCart();
      await expect(cartPage.itemNames).toHaveText(products.map((product) => product.name));
      await expect(cartPage.quantities).toHaveText(products.map(() => '1'));
    });
  },
);

test(
  'TC-CART-03 removing from the catalogue counts down and the badge disappears at zero',
  {
    tag: ['@p1'],
  },
  async ({ inventoryPage }) => {
    await test.step('1. Add the Backpack and the Bike Light', async () => {
      await inventoryPage.open();
      await inventoryPage.add(PRODUCTS.backpack);
      await inventoryPage.add(PRODUCTS.bikeLight);
      await expect(inventoryPage.header.cartBadge).toHaveText('2');
    });

    await test.step('2. Remove the Backpack', async () => {
      await inventoryPage.remove(PRODUCTS.backpack);
      await expect(inventoryPage.header.cartBadge).toHaveText('1');
      await expect(inventoryPage.addButton(PRODUCTS.backpack)).toHaveText('Add to cart');
    });

    await test.step('3. Remove the Bike Light: no badge is left', async () => {
      await inventoryPage.remove(PRODUCTS.bikeLight);
      await expect(inventoryPage.header.cartBadge).toBeHidden();
    });
  },
);

test(
  'TC-CART-03 removing from the cart takes the line away and the badge disappears at zero',
  {
    tag: ['@p1'],
  },
  async ({ cartWith, cartPage }) => {
    await test.step('1. Open a cart with the Backpack and the Bike Light', async () => {
      await cartWith(['backpack', 'bikeLight']);
      await cartPage.open();
      await expect(cartPage.items).toHaveCount(2);
    });

    await test.step('2. Remove the Backpack', async () => {
      await cartPage.remove(PRODUCTS.backpack);
      await expect(cartPage.itemNames).toHaveText([PRODUCTS.bikeLight.name]);
      await expect(cartPage.header.cartBadge).toHaveText('1');
    });

    await test.step('3. Remove the Bike Light: the cart is empty', async () => {
      await cartPage.remove(PRODUCTS.bikeLight);
      await expect(cartPage.items).toHaveCount(0);
      await expect(cartPage.header.cartBadge).toBeHidden();
    });
  },
);

test(
  'TC-CART-04 adding and removing on the product page, also when opened from the cart',
  {
    tag: ['@p2'],
  },
  async ({ page, inventoryPage, productPage, cartPage }) => {
    const product = PRODUCTS.fleeceJacket;

    await test.step('1. Add the Fleece Jacket on its product page', async () => {
      await productPage.open(product.id);
      await productPage.add();
      await expect(productPage.header.cartBadge).toHaveText('1');
      await expect(productPage.removeButton).toBeVisible();
    });

    await test.step('2. Back to products: the catalogue shows Remove for it', async () => {
      await productPage.backToProducts();
      await expect(inventoryPage.removeButton(product)).toBeVisible();
    });

    await test.step('3. Open the product from its line in the cart', async () => {
      await inventoryPage.header.openCart();
      await expect(cartPage.items).toHaveCount(1);
      await cartPage.openProduct(product);
      await expect(page).toHaveURL(new RegExp(`/inventory-item\\.html\\?id=${product.id}$`));
      await expect(productPage.backButton).toBeVisible();
      await expect(productPage.removeButton).toBeVisible();
    });

    await test.step('4. Remove it on the product page: the badge disappears', async () => {
      await productPage.remove();
      await expect(productPage.header.cartBadge).toBeHidden();
      await expect(productPage.addButton).toBeVisible();
    });
  },
);

test(
  'TC-CART-05 the cart survives a page reload and Continue Shopping',
  {
    tag: ['@p1'],
  },
  async ({ page, inventoryPage, cartPage }) => {
    const products = [PRODUCTS.backpack, PRODUCTS.bikeLight];

    await test.step('1. Add two products and open the cart', async () => {
      await inventoryPage.open();
      for (const product of products) await inventoryPage.add(product);
      await inventoryPage.header.openCart();
      await expect(cartPage.items).toHaveCount(2);
    });

    await test.step('2. Reload the page: both lines are still there', async () => {
      await page.reload();
      await expect(cartPage.itemNames).toHaveText(products.map((product) => product.name));
      await expect(cartPage.header.cartBadge).toHaveText('2');
    });

    await test.step('3. Continue Shopping: the catalogue still knows both products', async () => {
      await cartPage.continueShopping();
      await expect(inventoryPage.title).toHaveText(TITLES.inventory);
      await expect(inventoryPage.header.cartBadge).toHaveText('2');
      for (const product of products) {
        await expect(inventoryPage.removeButton(product)).toBeVisible();
      }
    });
  },
);
