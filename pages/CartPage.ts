
import { Page, Locator, expect } from '@playwright/test';

export class CartPage {
    readonly page: Page;
    readonly cartTitle: Locator;
    readonly cartItems: Locator;
    readonly checkoutButton: Locator;
    readonly continueShoppingButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.cartTitle = page.locator('.title');
        this.cartItems = page.locator('.cart_item');
        this.checkoutButton = page.getByRole('button', {
            name: 'Checkout'
        });
        this.continueShoppingButton = page.getByRole('button', {
            name: 'Continue Shopping'
        });
    }

    async verifyCartPage() {
        await expect(this.cartTitle).toHaveText('Your Cart');
    }

    async verifyProductInCart(productName: string) {
        await expect(
            this.cartItems.filter({ hasText: productName })
        ).toBeVisible();
    }

    async getCartItemCount() {
        return await this.cartItems.count();
    }

    async proceedToCheckout() {
        await this.checkoutButton.click();
    }

    async continueShopping() {
        await this.continueShoppingButton.click();
    }
}
