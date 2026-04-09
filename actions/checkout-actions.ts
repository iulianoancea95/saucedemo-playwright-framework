import { CheckoutCompletePage } from '../pages/checkout-complete-page';
import { CheckoutOverviewPage } from '../pages/checkout-overview-page';
import { CheckoutStepOnePage } from '../pages/checkout-step-one-page';
import type { CheckoutCustomer } from '../test-data/checkout-data';

export class CheckoutActions {
  public constructor(
    private readonly checkoutStepOnePage: CheckoutStepOnePage,
    private readonly checkoutOverviewPage: CheckoutOverviewPage,
    private readonly checkoutCompletePage: CheckoutCompletePage,
  ) {}

  public async submitCustomerInformation(customer: CheckoutCustomer): Promise<void> {
    await this.checkoutStepOnePage.fillCheckoutInformation(customer);
    await this.checkoutStepOnePage.continueCheckout();
  }

  public async cancelFromInformationStep(): Promise<void> {
    await this.checkoutStepOnePage.cancelCheckout();
  }

  public async cancelFromOverviewStep(): Promise<void> {
    await this.checkoutOverviewPage.cancelOrder();
  }

  public async finishOrder(): Promise<void> {
    await this.checkoutOverviewPage.finishOrder();
  }

  public async backToProducts(): Promise<void> {
    await this.checkoutCompletePage.backToHome();
  }
}
