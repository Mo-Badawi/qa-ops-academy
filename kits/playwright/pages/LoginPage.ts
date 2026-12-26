import type { Locator, Page } from '@playwright/test';

export class LoginPage {
  readonly error: Locator;
  constructor(private page: Page) {
    this.error = page.locator('#error-message'); // The shop gives this message no role. That is worth a bug report.
  }
  async open() { await this.page.goto('/shop/login.html'); }
  async signIn(email: string, password: string) {
    await this.page.getByLabel('Email').fill(email);
    await this.page.getByLabel('Password').fill(password);
    await this.page.getByRole('button', { name: 'Log In' }).click();
  }
}
