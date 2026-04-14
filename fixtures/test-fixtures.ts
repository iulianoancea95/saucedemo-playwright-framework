import { expect as baseExpect, test as base } from '@playwright/test';
import { AuthActions } from '../actions/auth-actions';
import { CartActions } from '../actions/cart-actions';
import { CheckoutActions } from '../actions/checkout-actions';
import { CartPage } from '../pages/cart-page';
import { CheckoutCompletePage } from '../pages/checkout-complete-page';
import { CheckoutOverviewPage } from '../pages/checkout-overview-page';
import { CheckoutStepOnePage } from '../pages/checkout-step-one-page';
import { InventoryPage } from '../pages/inventory-page';
import { LoginPage } from '../pages/login-page';
import { USERS, type UserCredentials } from '../test-data/users';
import type { Page } from '@playwright/test';

export interface AppFixtures {
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
  cartPage: CartPage;
  checkoutStepOnePage: CheckoutStepOnePage;
  checkoutOverviewPage: CheckoutOverviewPage;
  checkoutCompletePage: CheckoutCompletePage;
  authActions: AuthActions;
  cartActions: CartActions;
  checkoutActions: CheckoutActions;
  standardUser: UserCredentials;
  loggedInStandardUser: Page;
  loggedInPage: Page;
}

export const test = base.extend<AppFixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  inventoryPage: async ({ page }, use) => {
    await use(new InventoryPage(page));
  },
  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },
  checkoutStepOnePage: async ({ page }, use) => {
    await use(new CheckoutStepOnePage(page));
  },
  checkoutOverviewPage: async ({ page }, use) => {
    await use(new CheckoutOverviewPage(page));
  },
  checkoutCompletePage: async ({ page }, use) => {
    await use(new CheckoutCompletePage(page));
  },
  authActions: async ({ loginPage }, use) => {
    await use(new AuthActions(loginPage));
  },
  cartActions: async ({ inventoryPage, cartPage }, use) => {
    await use(new CartActions(inventoryPage, cartPage));
  },
  checkoutActions: async ({ checkoutStepOnePage, checkoutOverviewPage, checkoutCompletePage }, use) => {
    await use(new CheckoutActions(checkoutStepOnePage, checkoutOverviewPage, checkoutCompletePage));
  },
  standardUser: async ({}, use) => {
    await use(USERS.standard);
  },
  loggedInStandardUser: async ({ authActions, standardUser, page }, use) => {
    await authActions.loginAs(standardUser.username, standardUser.password);
    await use(page);
  },
  loggedInPage: async ({ page, inventoryPage}, use) => {
    await inventoryPage.navigate();
    await use(page);
  },
});

export const expect = baseExpect;
