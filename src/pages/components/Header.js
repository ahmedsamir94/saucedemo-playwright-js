// @ts-check

/** The bar at the top of every signed-in page: the cart icon and its badge. */
export class Header {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.cartLink = page.getByTestId('shopping-cart-link');
    this.cartBadge = page.getByTestId('shopping-cart-badge');
  }

  async openCart() {
    await this.cartLink.click();
  }
}
