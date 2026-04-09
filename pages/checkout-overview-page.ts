import type { Locator, Page } from '@playwright/test';
import { BasePage } from '../utils/base-page';
import { calculateItemTotal, parsePrice } from '../utils/price-utils';

export class CheckoutOverviewPage extends BasePage {
  private readonly summaryItems: Locator;
  private readonly itemPriceLabels: Locator;
  private readonly itemTotalLabel: Locator;
  private readonly taxLabel: Locator;
  private readonly totalLabel: Locator;
  private readonly finishButton: Locator;
  private readonly cancelButton: Locator;

  public constructor(page: Page) {
    super(page);
    this.summaryItems = page.locator('.cart_item');
    this.itemPriceLabels = page.locator('.inventory_item_price');
    this.itemTotalLabel = page.locator('.summary_subtotal_label');
    this.taxLabel = page.locator('.summary_tax_label');
    this.totalLabel = page.locator('.summary_total_label');
    this.finishButton = page.locator('#finish');
    this.cancelButton = page.locator('#cancel');
  }

  public async getOverviewItemNames(): Promise<string[]> {
    return this.executeStep('read overview item names', async () => this.summaryItems.locator('.inventory_item_name').allTextContents());
  }

  public async getOverviewPrices(): Promise<string[]> {
    return this.executeStep('read overview prices', async () => this.itemPriceLabels.allTextContents());
  }

  public async getComputedItemTotal(): Promise<number> {
    const prices = await this.getOverviewPrices();
    return calculateItemTotal(prices);
  }

  public async getDisplayedItemTotal(): Promise<number> {
    const raw = await this.text(this.itemTotalLabel, 'item total label');
    return parsePrice(raw);
  }

  public async getDisplayedTax(): Promise<number> {
    const raw = await this.text(this.taxLabel, 'tax label');
    return parsePrice(raw);
  }

  public async getDisplayedGrandTotal(): Promise<number> {
    const raw = await this.text(this.totalLabel, 'grand total label');
    return parsePrice(raw);
  }

  public async finishOrder(): Promise<void> {
    await this.click(this.finishButton, 'finish button');
  }

  public async cancelOrder(): Promise<void> {
    await this.click(this.cancelButton, 'cancel order button');
  }
}
