
import { test, expect } from '../../fixtures/base.fixture';

test.describe('Checkout Page Tests', () => {

    test.beforeEach(async ({ page, loginPage }) => {
        await loginPage.navigateToLoginPage();
        await loginPage.login('standard_user', 'secret_sauce');
    });

    test('TC010 - Complete checkout successfully', async ({
        productsPage,
        cartPage,
        checkoutPage
    }) => {

        // Step 1: Verify Products page
        await productsPage.verifyProductsPage();

        // Step 2: Add product to cart
        await productsPage.addProductToCart('Sauce Labs Backpack');

        // Step 3: Open cart
        await productsPage.openCart();
        await cartPage.verifyCartPage();

        // Step 4: Verify product in cart
        await cartPage.verifyProductInCart('Sauce Labs Backpack');

        // Step 5: Proceed to checkout
        await cartPage.proceedToCheckout();

        // Step 6: Enter customer details
        await checkoutPage.enterCustomerDetails(
            'Sumita',
            'Gloria',
            '620001'
        );

        // Step 7: Continue checkout
        await checkoutPage.continueCheckout();

        // Step 8: Verify checkout overview
        await checkoutPage.verifyCheckoutOverview();

        // Step 9: Finish checkout
        await checkoutPage.finishCheckout();

        // Step 10: Verify successful order
        await checkoutPage.verifyOrderSuccess();
    });

});
