// @ts-check

/** The footer of every signed-in page: social links and the copyright line. */
export class Footer {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
    this.copyright = page.getByTestId('footer-copy');
  }

  /** @param {string} testId for example 'social-x' */
  link(testId) {
    return this.page.getByTestId(testId);
  }
}
