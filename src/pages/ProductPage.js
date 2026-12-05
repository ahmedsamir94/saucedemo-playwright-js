// @ts-check
import { BasePage } from './BasePage.js';

/** The page of one product, opened from the catalogue or from the cart. */
export class ProductPage extends BasePage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    super(page);
    this.name = page.getByTestId('inventory-item-name');
    this.description = page.getByTestId('inventory-item-desc');
    this.price = page.getByTestId('inventory-item-price');
    this.image = page.getByTestId('inventory-container').getByRole('img');
    this.addButton = page.getByTestId('add-to-cart');
    this.removeButton = page.getByTestId('remove');
    this.backButton = page.getByTestId('back-to-products');
  }

  /** @param {number} id product number, as in /inventory-item.html?id=4 */
  async open(id) {
    await this.page.goto(`/inventory-item.html?id=${id}`);
  }

  async add() {
    await this.addButton.click();
  }

  async remove() {
    await this.removeButton.click();
  }

  async backToProducts() {
    await this.backButton.click();
  }
}
