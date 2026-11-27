
import { test, expect } from '../../fixtures/base.fixture';

test.describe('Cart Page Tests', () => {

    test.beforeEach(async ({ page, loginPage }) => {
        await loginPage.navigateToLoginPage();
        await loginPage.login('standard_user', 'secret_sauce');
    });

    test('TC009 - Verify product in cart', async ({
        productsPage,
        cartPage
    }) => {

        // Add product to cart
        await productsPage.verifyProductsPage();
        await productsPage.addProductToCart('Sauce Labs Backpack');

        // Open cart
        await productsPage.openCart();

        // Verify cart page
        await cartPage.verifyCartPage();

        // Verify selected product
        await cartPage.verifyProductInCart('Sauce Labs Backpack');

        // Verify cart item count
        const count = await cartPage.getCartItemCount();
        expect(count).toBe(1);
    });

});
