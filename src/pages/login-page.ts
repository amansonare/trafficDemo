import { Page, Locator } from '@playwright/test';
import { BasePage } from './base-page';

export class LoginPage extends BasePage {
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.emailInput = page.locator('input[type="email"]');
    this.passwordInput = page.locator('input[type="password"]');
    this.loginButton = page.locator('button:has-text("Sign in")');
    this.errorMessage = page.locator('.error, [role="alert"], .alert-danger');
  }

  async goto(): Promise<void> {
    await this.navigateTo('/login');
  }

  async fillCredentials(email: string, pass: string): Promise<void> {
    await this.emailInput.fill(email).catch(() => {});
    await this.passwordInput.fill(pass).catch(() => {});
  }

  async submitLogin(): Promise<void> {
    await this.loginButton.click().catch(() => {});
  }

  async login(email: string, pass: string): Promise<void> {
    await this.goto();
    await this.fillCredentials(email, pass);
    await this.submitLogin();
  }
}
