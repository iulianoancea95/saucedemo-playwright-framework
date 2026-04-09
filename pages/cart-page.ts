import type { Locator, Page } from '@playwright/test';
import { BasePage } from '../utils/base-page';

export class CartPage extends BasePage {
  private readonly cartItems: Locator;
  private readonly checkoutButton: Locator;
  private readonly continueShoppingButton: Locator;

  public constructor(page: Page) {
    super(page);
    this.cartItems = page.locator('.cart_item');
    this.checkoutButton = page.locator('#checkout');
    this.continueShoppingButton = page.locator('#continue-shopping');
  }

  private cartItemByName(productName: string): Locator {
    return this.cartItems.filter({
      has: this.page.locator('.inventory_item_name', { hasText: productName }),
    });
  }

  private removeButton(productName: string): Locator {
    return this.cartItemByName(productName).locator('button', { hasText: 'Remove' });
  }

  public async removeProduct(productName: string): Promise<void> {
    await this.click(this.removeButton(productName), `remove product ${productName} from cart`);
  }

  public async proceedToCheckout(): Promise<void> {
    await this.click(this.checkoutButton, 'checkout button');
  }

  public async continueShopping(): Promise<void> {
    await this.click(this.continueShoppingButton, 'continue shopping button');
  }

  public async getItemNames(): Promise<string[]> {
    return this.executeStep('read cart item names', async () => this.page.locator('.inventory_item_name').allTextContents());
  }
}
