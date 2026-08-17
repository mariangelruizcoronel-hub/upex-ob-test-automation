import { Page, Locator, expect } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly loginNavButton: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly submitButton: Locator;
  readonly copyEmailButton: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.loginNavButton = page.getByText('Login', { exact: true });
    this.emailInput = page.getByTestId('login-email-input');
    this.passwordInput = page.getByTestId('login-password-input');
    this.submitButton = page.getByTestId('login-submit-button');
    this.copyEmailButton = page.getByTestId('copy-email-button');
    this.errorMessage = page.locator(':text("Invalid email or password")');
  }

  async navigateToHome(url: string) {
    await this.page.goto(url);
    await this.loginNavButton.click();
  }

  async fillCredentials(email: string, pass: string) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(pass);
  }

  async submitLogin() {
    await this.submitButton.click();
  }

  async login(email: string, pass: string) {
    await this.fillCredentials(email, pass);
    await this.submitLogin();
  }

  async clickCopyEmail() {
    await this.copyEmailButton.click();
  }

  async verifyErrorMessageVisible() {
    await expect(this.errorMessage).toBeVisible();
  }
}