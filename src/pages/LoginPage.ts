import { Page } from '@playwright/test';
import { loginSelectors } from '../selectors/login.selectors';

export class LoginPage {
  constructor(private page: Page) {}

  async open() {
    await this.page.goto('https://automationexercise.com/login', { waitUntil: 'load' });
  }

  async login(email: string, password: string) {
  await this.page.fill(loginSelectors.emailInput, email);
  await this.page.fill(loginSelectors.passwordInput, password);

  await Promise.all([
    this.page.waitForSelector('text=Logged in as', { timeout: 10000 }),
    this.page.click(loginSelectors.loginButton)
  ]);
}

}
