// @ts-check

/** The sign-in page at the root of the shop. */
export class LoginPage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
    this.username = page.getByTestId('username');
    this.password = page.getByTestId('password');
    this.loginButton = page.getByTestId('login-button');
    this.error = page.getByTestId('error');
    this.closeErrorButton = page.getByTestId('error-button');
    /** The red marks shown inside the fields while an error is on screen. */
    this.errorIcons = page.locator('.error_icon');
  }

  async open() {
    await this.page.goto('/');
  }

  /**
   * @param {string} username
   * @param {string} password
   */
  async fillCredentials(username, password) {
    await this.username.fill(username);
    await this.password.fill(password);
  }

  /**
   * @param {string} username
   * @param {string} password
   * @param {'button' | 'enter'} [submitWith] the Login button, or the Enter key in the password field
   */
  async signIn(username, password, submitWith = 'button') {
    await this.fillCredentials(username, password);
    if (submitWith === 'enter') {
      await this.password.press('Enter');
    } else {
      await this.loginButton.click();
    }
  }
}
