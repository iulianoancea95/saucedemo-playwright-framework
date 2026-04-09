import { CHECKOUT_DATA } from '../test-data/checkout-data';
import { PRODUCTS } from '../test-data/products';
import { expect, test } from '../fixtures/test-fixtures';
import { Logger } from '../utils/logger';

test.describe('Order Placement Regression @regression @checkout', () => {
  test.beforeEach(async ({}, testInfo) => {
    Logger.info(`Pornesc testul: ${testInfo.title}`);
    Logger.info(`Tag-uri active: ${testInfo.tags.join(', ') || 'fără tag-uri explicite'}`);
  });

  test.afterEach(async ({}, testInfo) => {
    if (testInfo.status === testInfo.expectedStatus) {
      Logger.success(`Test finalizat cu succes: ${testInfo.title}`);
      return;
    }

    Logger.error(`Test eșuat: ${testInfo.title}`);
    Logger.error(`Status final: ${testInfo.status}`);
  });

  test('should place an order successfully with one item @smoke @happy-path', async ({
    loggedInStandardUser,
    cartActions,
    checkoutActions,
    checkoutOverviewPage,
    checkoutCompletePage,
    page,
  }) => {
    await test.step('Adaug produsul și ajung în coș', async () => {
      await cartActions.addProductsAndOpenCart([PRODUCTS.backpack]);
      await cartActions.continueToCheckout();
    });

    await test.step('Completez datele clientului și verific sumarul comenzii', async () => {
      await checkoutActions.submitCustomerInformation(CHECKOUT_DATA.validCustomer);
      await expect(page).toHaveURL(/checkout-step-two/);
      await expect(await checkoutOverviewPage.getOverviewItemNames()).toEqual([PRODUCTS.backpack]);
      await expect(await checkoutOverviewPage.getDisplayedItemTotal()).toBe(await checkoutOverviewPage.getComputedItemTotal());
    });

    await test.step('Finalizez comanda și verific mesajul de succes', async () => {
      await checkoutActions.finishOrder();
      await expect(page).toHaveURL(/checkout-complete/);
      await expect(await checkoutCompletePage.getCompletionHeader()).toBe('Thank you for your order!');
      await expect(await checkoutCompletePage.getCompletionText()).toContain('Your order has been dispatched');
    });
  });

  test('should place an order successfully with multiple items @regression @happy-path', async ({
    loggedInStandardUser,
    cartActions,
    checkoutActions,
    checkoutOverviewPage,
    checkoutCompletePage,
    page,
  }) => {
    const selectedProducts = [PRODUCTS.backpack, PRODUCTS.bikeLight, PRODUCTS.boltShirt] as const;

    await cartActions.addProductsAndOpenCart(selectedProducts);
    await cartActions.continueToCheckout();
    await checkoutActions.submitCustomerInformation(CHECKOUT_DATA.validCustomer);

    const itemTotal = await checkoutOverviewPage.getDisplayedItemTotal();
    const tax = await checkoutOverviewPage.getDisplayedTax();
    const grandTotal = await checkoutOverviewPage.getDisplayedGrandTotal();

    await expect(await checkoutOverviewPage.getOverviewItemNames()).toEqual(selectedProducts);
    await expect(itemTotal).toBe(await checkoutOverviewPage.getComputedItemTotal());
    await expect(grandTotal).toBeCloseTo(itemTotal + tax, 2);

    await checkoutActions.finishOrder();

    await expect(page).toHaveURL(/checkout-complete/);
    await expect(await checkoutCompletePage.getCompletionHeader()).toBe('Thank you for your order!');
  });

  test('should validate required first name on checkout step one @regression @negative', async ({
    loggedInStandardUser,
    cartActions,
    checkoutStepOnePage,
    page,
  }) => {
    await cartActions.addProductsAndOpenCart([PRODUCTS.backpack]);
    await cartActions.continueToCheckout();
    await checkoutStepOnePage.fillCheckoutInformation(CHECKOUT_DATA.missingFirstName);
    await checkoutStepOnePage.continueCheckout();

    await expect(page).toHaveURL(/checkout-step-one/);
    await expect(await checkoutStepOnePage.getErrorMessage()).toBe('Error: First Name is required');
  });

  test('should validate required last name on checkout step one @regression @negative', async ({
    loggedInStandardUser,
    cartActions,
    checkoutStepOnePage,
    page,
  }) => {
    await cartActions.addProductsAndOpenCart([PRODUCTS.backpack]);
    await cartActions.continueToCheckout();
    await checkoutStepOnePage.fillCheckoutInformation(CHECKOUT_DATA.missingLastName);
    await checkoutStepOnePage.continueCheckout();

    await expect(page).toHaveURL(/checkout-step-one/);
    await expect(await checkoutStepOnePage.getErrorMessage()).toBe('Error: Last Name is required');
  });

  test('should validate required postal code on checkout step one @regression @negative', async ({
    loggedInStandardUser,
    cartActions,
    checkoutStepOnePage,
    page,
  }) => {
    await cartActions.addProductsAndOpenCart([PRODUCTS.backpack]);
    await cartActions.continueToCheckout();
    await checkoutStepOnePage.fillCheckoutInformation(CHECKOUT_DATA.missingPostalCode);
    await checkoutStepOnePage.continueCheckout();

    await expect(page).toHaveURL(/checkout-step-one/);
    await expect(await checkoutStepOnePage.getErrorMessage()).toBe('Error: Postal Code is required');
  });

  test('should cancel checkout from customer information step @regression @cancel-flow', async ({
    loggedInStandardUser,
    cartActions,
    checkoutActions,
    cartPage,
    page,
  }) => {
    await cartActions.addProductsAndOpenCart([PRODUCTS.backpack]);
    await cartActions.continueToCheckout();
    await checkoutActions.cancelFromInformationStep();

    await expect(page).toHaveURL(/cart/);
    await expect(await cartPage.getItemNames()).toEqual([PRODUCTS.backpack]);
  });

  test('should cancel checkout from overview step @regression @cancel-flow', async ({
    loggedInStandardUser,
    cartActions,
    checkoutActions,
    inventoryPage,
    page,
  }) => {
    await cartActions.addProductsAndOpenCart([PRODUCTS.backpack, PRODUCTS.bikeLight]);
    await cartActions.continueToCheckout();
    await checkoutActions.submitCustomerInformation(CHECKOUT_DATA.validCustomer);
    await checkoutActions.cancelFromOverviewStep();

    await expect(page).toHaveURL(/inventory/);
    await expect(await inventoryPage.getCartBadgeCount()).toBe(2);
  });

  test('should remove an item before checkout and keep only remaining item in summary @regression @cart', async ({
    loggedInStandardUser,
    cartActions,
    cartPage,
    checkoutActions,
    checkoutOverviewPage,
  }) => {
    await cartActions.addProductsAndOpenCart([PRODUCTS.backpack, PRODUCTS.bikeLight]);
    await cartActions.removeProductFromCart(PRODUCTS.bikeLight);
    await expect(await cartPage.getItemNames()).toEqual([PRODUCTS.backpack]);

    await cartActions.continueToCheckout();
    await checkoutActions.submitCustomerInformation(CHECKOUT_DATA.validCustomer);

    await expect(await checkoutOverviewPage.getOverviewItemNames()).toEqual([PRODUCTS.backpack]);
  });

  test('should return to products page after successful order @regression @post-checkout', async ({
    loggedInStandardUser,
    cartActions,
    checkoutActions,
    inventoryPage,
    page,
  }) => {
    await cartActions.addProductsAndOpenCart([PRODUCTS.backpack]);
    await cartActions.continueToCheckout();
    await checkoutActions.submitCustomerInformation(CHECKOUT_DATA.validCustomer);
    await checkoutActions.finishOrder();
    await checkoutActions.backToProducts();

    await expect(page).toHaveURL(/inventory/);
    await expect(await inventoryPage.getCartBadgeCount()).toBe(0);
    await expect(inventoryPage.inventoryContainer).toBeVisible();
  });
});
