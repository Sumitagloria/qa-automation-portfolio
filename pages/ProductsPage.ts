
import { Page, Locator, expect } from '@playwright/test';

export class ProductsPage {
    readonly page: Page;
    readonly pageTitle: Locator;
    readonly productItems: Locator;
    readonly cartIcon: Locator;
    readonly cartBadge: Locator;

    constructor(page: Page) {
        this.page = page;
        this.pageTitle = page.locator('.title');
        this.productItems = page.locator('.inventory_item');
        this.cartIcon = page.locator('.shopping_cart_link');
        this.cartBadge = page.locator('.shopping_cart_badge');
    }

    async verifyProductsPage() {
        await expect(this.pageTitle).toHaveText('Products');
    }

    async getProductCount() {
        return await this.productItems.count();
    }

    async addProductToCart(productName: string) {
        const product = this.productItems.filter({
            hasText: productName
        });

        await product.getByRole('button', {
            name: 'Add to cart'
        }).click();
    }

    async openCart() {
        await this.cartIcon.click();
    }

    async getCartCount() {
        return await this.cartBadge.count();
    }
}
