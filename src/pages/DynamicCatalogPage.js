// @ts-check
import { BasePage } from './BasePage.js';

/** The three Dynamic Catalog pages: Spinner, Lazy Load and Slider. */
export class DynamicCatalogPage extends BasePage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    super(page);
    // Spinner
    this.spinner = page.getByTestId('dynamic-catalog-spinner');
    this.spinnerNames = page.locator('[data-test^="spinner-item-"][data-test$="-name"]');
    // Lazy Load
    this.lazyCards = page.locator('[data-test^="lazy-load-item-"][data-test$="-name"]');
    this.lazyPlaceholders = page.locator(
      '[data-test^="lazy-load-item-"][data-test$="-placeholder"]',
    );
    this.lazySentinel = page.getByTestId('dynamic-catalog-lazy-load-sentinel');
    // Slider
    this.sliderName = page.getByTestId('dynamic-catalog-slider-item-name');
    this.sliderPrice = page.getByTestId('dynamic-catalog-slider-item-price');
    this.sliderDots = page.locator('[data-test^="dynamic-catalog-slider-dot-"]');
  }

  /** @param {import('./components/Menu.js').DynamicCatalogKind} kind */
  async open(kind) {
    await this.page.goto(`/dynamic-catalog-${kind}.html`);
  }

  /** @param {number} index position of the dot, from 0 */
  sliderDot(index) {
    return this.page.getByTestId(`dynamic-catalog-slider-dot-${index}`);
  }
}
