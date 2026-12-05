// @ts-check
import { BasePage } from './BasePage.js';

/** @typedef {import('../data/products.js').Product} Product */

/** The cart: one line per product, with quantity, name, description and price. */
export class CartPage extends BasePage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    super(page);
    this.items = page.getByTestId('inventory-item');
    this.quantities = page.getByTestId('item-quantity');
    this.itemNames = page.getByTestId('inventory-item-name');
    this.itemDescriptions = page.getByTestId('inventory-item-desc');
    this.itemPrices = page.getByTestId('inventory-item-price');
    this.checkoutButton = page.getByTestId('checkout');
    /** The Checkout button while it can be pressed. Matches nothing when it is disabled or absent. */
    this.enabledCheckoutButton = page.locator('[data-test="checkout"]:enabled');
    this.continueShoppingButton = page.getByTestId('continue-shopping');
  }

  async open() {
    await this.page.goto('/cart.html');
  }

  /** @param {Product} product */
  removeButton(product) {
    return this.page.getByTestId(`remove-${product.slug}`);
  }

  /** @param {Product} product */
  async remove(product) {
    await this.removeButton(product).click();
  }

  /** @param {Product} product */
  async openProduct(product) {
    await this.page.getByTestId(`item-${product.id}-title-link`).click();
  }

  async checkout() {
    await this.checkoutButton.click();
  }

  async continueShopping() {
    await this.continueShoppingButton.click();
  }
}
