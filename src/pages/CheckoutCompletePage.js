// @ts-check
import { BasePage } from './BasePage.js';

/** The last page of checkout: the thank-you message and the PDF receipt. */
export class CheckoutCompletePage extends BasePage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    super(page);
    this.thankYou = page.getByTestId('complete-header');
    this.dispatchText = page.getByTestId('complete-text');
    this.backHomeButton = page.getByTestId('back-to-products');
    this.receiptButton = page.getByTestId('generate-pdf-order');
  }

  async backHome() {
    await this.backHomeButton.click();
  }

  /** Clicks Generate PDF order and returns the download. */
  async downloadReceipt() {
    const download = this.page.waitForEvent('download');
    await this.receiptButton.click();
    return download;
  }
}
