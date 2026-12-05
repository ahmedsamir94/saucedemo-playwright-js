// @ts-check
import { BasePage } from './BasePage.js';

/** @typedef {import('../data/products.js').Product} Product */

/** The catalogue: the list of products, the sort list and the add and remove buttons. */
export class InventoryPage extends BasePage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    super(page);
    this.sortSelect = page.getByTestId('product-sort-container');
    this.activeSort = page.getByTestId('active-option');
    this.items = page.getByTestId('inventory-item');
    this.itemNames = page.getByTestId('inventory-item-name');
    this.itemPrices = page.getByTestId('inventory-item-price');
    // The image and the name of a card also carry the button role, so the cart buttons
    // are picked by their data-test names.
    /** The Add to cart or Remove button of every product, in the order of the list. */
    this.cartButtons = this.items.locator('[data-test^="add-to-cart-"], [data-test^="remove-"]');
  }

  async open() {
    await this.page.goto('/inventory.html');
  }

  /**
   * The card of one product.
   * @param {Product} product
   */
  item(product) {
    return this.items.filter({ has: this.page.getByTestId(`item-${product.id}-title-link`) });
  }

  /** @param {Product} product */
  image(product) {
    return this.page.getByTestId(`inventory-item-${product.slug}-img`);
  }

  /** @param {Product} product */
  addButton(product) {
    return this.page.getByTestId(`add-to-cart-${product.slug}`);
  }

  /** @param {Product} product */
  removeButton(product) {
    return this.page.getByTestId(`remove-${product.slug}`);
  }

  /** @param {Product} product */
  async add(product) {
    await this.addButton(product).click();
  }

  /** @param {Product} product */
  async remove(product) {
    await this.removeButton(product).click();
  }

  /** @param {Product} product */
  async openProductByName(product) {
    await this.page.getByTestId(`item-${product.id}-title-link`).click();
  }

  /** @param {Product} product */
  async openProductByImage(product) {
    await this.page.getByTestId(`item-${product.id}-img-link`).click();
  }

  /** @param {import('../data/products.js').SortOption} option */
  async sortBy(option) {
    await this.sortSelect.selectOption(option.value);
  }

  /**
   * The names or the prices of the list, top to bottom.
   * @param {'name' | 'price'} field
   */
  column(field) {
    return field === 'name' ? this.itemNames : this.itemPrices;
  }

  /**
   * True when the image has finished loading and has a size, so the customer really sees it.
   * @param {import('@playwright/test').Locator} image
   */
  static async isLoaded(image) {
    return image.evaluate((element) => {
      const img = /** @type {HTMLImageElement} */ (element);
      return img.complete && img.naturalWidth > 0;
    });
  }
}
