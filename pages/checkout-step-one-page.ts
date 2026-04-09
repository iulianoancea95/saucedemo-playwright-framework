import type { Locator, Page } from '@playwright/test';
import { BasePage } from '../utils/base-page';
import type { CheckoutCustomer } from '../test-data/checkout-data';

export class CheckoutStepOnePage extends BasePage {
  private readonly firstNameInput: Locator;
  private readonly lastNameInput: Locator;
  private readonly postalCodeInput: Locator;
  private readonly continueButton: Locator;
  private readonly cancelButton: Locator;
  private readonly errorMessage: Locator;

  public constructor(page: Page) {
    super(page);
    this.firstNameInput = page.locator('#first-name');
    this.lastNameInput = page.locator('#last-name');
    this.postalCodeInput = page.locator('#postal-code');
    this.continueButton = page.locator('#continue');
    this.cancelButton = page.locator('#cancel');
    this.errorMessage = page.locator('[data-test="error"]');
  }

  public async enterFirstName(value: string): Promise<void> {
    await this.type(this.firstNameInput, value, 'first name input');
  }

  public async enterLastName(value: string): Promise<void> {
    await this.type(this.lastNameInput, value, 'last name input');
  }

  public async enterPostalCode(value: string): Promise<void> {
    await this.type(this.postalCodeInput, value, 'postal code input');
  }

  public async fillCheckoutInformation({ firstName = '', lastName = '', postalCode = '' }: Partial<CheckoutCustomer>): Promise<void> {
    await this.enterFirstName(firstName);
    await this.enterLastName(lastName);
    await this.enterPostalCode(postalCode);
  }

  public async continueCheckout(): Promise<void> {
    await this.click(this.continueButton, 'continue checkout button');
  }

  public async cancelCheckout(): Promise<void> {
    await this.click(this.cancelButton, 'cancel checkout button');
  }

  public async getErrorMessage(): Promise<string> {
    return this.text(this.errorMessage, 'checkout error message');
  }
}
