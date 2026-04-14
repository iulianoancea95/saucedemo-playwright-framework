import type { Locator, Page } from '@playwright/test';
import { BasePage } from '../utils/base-page';

export class InventoryPage extends BasePage {
  public readonly inventoryContainer: Locator;
  private readonly shoppingCartLink: Locator;
  private readonly shoppingCartBadge: Locator;

  public constructor(page: Page) {
    super(page);
    this.inventoryContainer = page.locator('[data-test="inventory-container"]');
    this.shoppingCartLink = page.locator('.shopping_cart_link');
    this.shoppingCartBadge = page.locator('.shopping_cart_badge');
  }

  public async navigate(): Promise<void> {
    await this.page.goto('/inventory.html');
  }

  private inventoryItemByName(productName: string): Locator {
    return this.page
      .locator('.inventory_item')
      .filter({ has: this.page.locator('.inventory_item_name', { hasText: productName }) });
  }

  private addToCartButton(productName: string): Locator {
    return this.inventoryItemByName(productName).locator('button', { hasText: 'Add to cart' });
  }

  private removeButton(productName: string): Locator {
    return this.inventoryItemByName(productName).locator('button', { hasText: 'Remove' });
  }

  public async addProductToCart(productName: string): Promise<void> {
    await this.click(this.addToCartButton(productName), `butonul Add to cart pentru produsul ${productName}`);
  }

  public async removeProductFromCart(productName: string): Promise<void> {
    await this.click(this.removeButton(productName), `butonul Remove pentru produsul ${productName}`);
  }

  public async openCart(): Promise<void> {
    await this.click(this.shoppingCartLink, 'iconița coșului de cumpărături');
  }

  public async getCartBadgeCount(): Promise<number> {
    if ((await this.shoppingCartBadge.count()) === 0) {
      return 0;
    }

    return this.executeStep('Citesc numărul de produse din coș', async () => {
      const text = (await this.shoppingCartBadge.textContent())?.trim() ?? '0';
      return Number.parseInt(text, 10);
    });
  }
}
