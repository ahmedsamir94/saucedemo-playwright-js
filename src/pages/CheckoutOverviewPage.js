// @ts-check
import { BasePage } from './BasePage.js';

/** Checkout step two: the order lines, payment, delivery and the three amounts. */
export class CheckoutOverviewPage extends BasePage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    super(page);
    this.quantities = page.getByTestId('item-quantity');
    this.itemNames = page.getByTestId('inventory-item-name');
    this.itemPrices = page.getByTestId('inventory-item-price');
    this.paymentInfo = page.getByTestId('payment-info-value');
    this.shippingInfo = page.getByTestId('shipping-info-value');
    this.itemTotal = page.getByTestId('subtotal-label');
    this.tax = page.getByTestId('tax-label');
    this.total = page.getByTestId('total-label');
    this.finishButton = page.getByTestId('finish');
    this.cancelButton = page.getByTestId('cancel');
  }

  /** Opens the overview by its address. Only TC-CHK-10 does this, to prove it should not work. */
  async open() {
    await this.page.goto('/checkout-step-two.html');
  }

  /** The three amounts as the page prints them. */
  async amounts() {
    return {
      itemTotal: await this.itemTotal.innerText(),
      tax: await this.tax.innerText(),
      total: await this.total.innerText(),
    };
  }

  async finish() {
    await this.finishButton.click();
  }

  async cancel() {
    await this.cancelButton.click();
  }
}
