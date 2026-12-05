// @ts-check
import { test, expect } from '../../src/fixtures/test.js';
import { TITLES } from '../../src/data/messages.js';
import { PRODUCTS_BY_ID, priceOf } from '../../src/data/products.js';

test(
  'TC-CAT-05 Dynamic Catalog Spinner: the products replace the spinner',
  {
    tag: ['@p3'],
  },
  async ({ page, inventoryPage, dynamicCatalogPage }) => {
    const menu = inventoryPage.menu;

    await test.step('1. Open the menu and Dynamic Catalog, then stop the page clock', async () => {
      await page.clock.install();
      await inventoryPage.open();
      await menu.open();
      await menu.dynamicCatalog.click();
      await expect(menu.dynamicCatalogEntry('spinner')).toBeVisible();
      await page.clock.pauseAt(Date.now() + 1_000);
    });

    await test.step('2. Choose Spinner: a spinner is shown and no product yet', async () => {
      await menu.dynamicCatalogEntry('spinner').click();
      await expect(dynamicCatalogPage.title).toHaveText(TITLES.spinner);
      await expect(dynamicCatalogPage.spinner).toBeVisible();
      await expect(dynamicCatalogPage.spinnerNames).toHaveCount(0);
    });

    await test.step('3. Let four seconds pass: the six products replace the spinner', async () => {
      await page.clock.runFor(4_000);
      await expect(dynamicCatalogPage.spinnerNames).toHaveText(PRODUCTS_BY_ID.map((p) => p.name));
      await expect(dynamicCatalogPage.spinner).toBeHidden();
    });
  },
);

test(
  'TC-CAT-05 Dynamic Catalog Lazy Load: scrolling to the end loads more products',
  {
    tag: ['@p3'],
  },
  async ({ inventoryPage, dynamicCatalogPage }) => {
    await test.step('1. Open Dynamic Catalog, then Lazy Load, from the menu', async () => {
      await inventoryPage.open();
      await inventoryPage.menu.openDynamicCatalog('lazy-load');
      await expect(dynamicCatalogPage.title).toHaveText(TITLES['lazy-load']);
    });

    await test.step('2. Eight products and four loading placeholders are shown', async () => {
      await expect(dynamicCatalogPage.lazyCards).toHaveCount(8);
      await expect(dynamicCatalogPage.lazyPlaceholders).toHaveCount(4);
      await expect(dynamicCatalogPage.lazyPlaceholders.first()).toHaveText('Loading…');
    });

    await test.step('3. Scroll to the end of the list: more products load', async () => {
      await dynamicCatalogPage.lazySentinel.scrollIntoViewIfNeeded();
      await expect.poll(() => dynamicCatalogPage.lazyCards.count()).toBeGreaterThan(8);
    });
  },
);

test.describe('Slider, with the page clock under test control', () => {
  test.beforeEach(async ({ page, dynamicCatalogPage }) => {
    // The slider moves on every two seconds. The page clock is taken over so the test,
    // not the timer, decides when time passes.
    await page.clock.install();
    await dynamicCatalogPage.open('slider');
    await expect(dynamicCatalogPage.sliderDots).toHaveCount(PRODUCTS_BY_ID.length);
    await page.clock.pauseAt(Date.now() + 60_000);
  });

  test('TC-CAT-06 each dot shows its product', { tag: ['@p3'] }, async ({ dynamicCatalogPage }) => {
    for (const [index, product] of PRODUCTS_BY_ID.entries()) {
      await test.step(`Dot ${index + 1}: ${product.name}`, async () => {
        const dot = dynamicCatalogPage.sliderDot(index);
        await expect(dot).toHaveAttribute('aria-label', `Show ${product.name}`);
        await dot.click();
        await expect(dynamicCatalogPage.sliderName).toHaveText(product.name);
        await expect(dynamicCatalogPage.sliderPrice).toHaveText(priceOf(product));
        await expect(dot).toHaveAttribute('aria-current', 'true');
      });
    }
  });

  test(
    'TC-CAT-06 the slider moves to the next product by itself',
    { tag: ['@p3'] },
    async ({ page, dynamicCatalogPage }) => {
      await test.step('1. Show the first product', async () => {
        await dynamicCatalogPage.sliderDot(0).click();
        await expect(dynamicCatalogPage.sliderName).toHaveText(PRODUCTS_BY_ID[0].name);
      });

      await test.step('2. Let two seconds pass: the second product is shown', async () => {
        await page.clock.runFor(2_000);
        await expect(dynamicCatalogPage.sliderName).toHaveText(PRODUCTS_BY_ID[1].name);
        await expect(dynamicCatalogPage.sliderDot(1)).toHaveAttribute('aria-current', 'true');
      });

      await test.step('3. Five more steps of two seconds: the slider is back at the first product', async () => {
        await page.clock.runFor(10_000);
        await expect(dynamicCatalogPage.sliderName).toHaveText(PRODUCTS_BY_ID[0].name);
      });
    },
  );
});
