// @ts-check
import { BasePage } from './BasePage.js';

/** Checkout step one: the customer's first name, last name and postal code. */
export class CheckoutInfoPage extends BasePage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    super(page);
    this.firstName = page.getByTestId('firstName');
    this.lastName = page.getByTestId('lastName');
    this.postalCode = page.getByTestId('postalCode');
    this.continueButton = page.getByTestId('continue');
    this.cancelButton = page.getByTestId('cancel');
    this.error = page.getByTestId('error');
    this.closeErrorButton = page.getByTestId('error-button');
    /** The red marks shown inside the fields while an error is on screen. */
    this.errorIcons = page.locator('.error_icon');
  }

  async open() {
    await this.page.goto('/checkout-step-one.html');
  }

  /** @param {import('../data/checkout.js').Customer} customer */
  async enterDetails(customer) {
    await this.firstName.fill(customer.firstName);
    await this.lastName.fill(customer.lastName);
    await this.postalCode.fill(customer.postalCode);
  }

  /**
   * Fills the form and presses Continue.
   * @param {import('../data/checkout.js').Customer} customer
   */
  async submit(customer) {
    await this.enterDetails(customer);
    await this.continueButton.click();
  }

  async cancel() {
    await this.cancelButton.click();
  }
}
