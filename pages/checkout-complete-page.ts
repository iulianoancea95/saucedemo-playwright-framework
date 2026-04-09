import type { Locator, Page } from '@playwright/test';
import { BasePage } from '../utils/base-page';

export class CheckoutCompletePage extends BasePage {
  private readonly completeHeader: Locator;
  private readonly completeText: Locator;
  private readonly backHomeButton: Locator;

  public constructor(page: Page) {
    super(page);
    this.completeHeader = page.locator('.complete-header');
    this.completeText = page.locator('.complete-text');
    this.backHomeButton = page.locator('#back-to-products');
  }

  public async getCompletionHeader(): Promise<string> {
    return this.text(this.completeHeader, 'completion header');
  }

  public async getCompletionText(): Promise<string> {
    return this.text(this.completeText, 'completion text');
  }

  public async backToHome(): Promise<void> {
    await this.click(this.backHomeButton, 'back home button');
  }
}
