import type { Page } from '@playwright/test';
import { BasePage } from '../utils/base-page';

export class LoginPage extends BasePage {
  private readonly usernameInput;
  private readonly passwordInput;
  private readonly loginButton;

  public constructor(page: Page) {
    super(page);
    this.usernameInput = page.locator('#user-name');
    this.passwordInput = page.locator('#password');
    this.loginButton = page.locator('#login-button');
  }

  public async navigate(): Promise<void> {
    await this.open('/');
  }

  public async login(username: string, password: string): Promise<void> {
    await this.type(this.usernameInput, username, 'username input');
    await this.type(this.passwordInput, password, 'password input');
    await this.click(this.loginButton, 'login button');
  }
}
