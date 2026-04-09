import { CartPage } from '../pages/cart-page';
import { InventoryPage } from '../pages/inventory-page';

export class CartActions {
  public constructor(
    private readonly inventoryPage: InventoryPage,
    private readonly cartPage: CartPage,
  ) {}

  public async addProductsAndOpenCart(productNames: readonly string[]): Promise<void> {
    for (const productName of productNames) {
      await this.inventoryPage.addProductToCart(productName);
    }
    await this.inventoryPage.openCart();
  }

  public async removeProductFromCart(productName: string): Promise<void> {
    await this.cartPage.removeProduct(productName);
  }

  public async continueToCheckout(): Promise<void> {
    await this.cartPage.proceedToCheckout();
  }
}
