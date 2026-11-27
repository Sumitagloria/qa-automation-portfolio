
import { Page, Locator, expect } from '@playwright/test';

export class CheckoutPage {
    readonly page: Page;
    readonly firstName: Locator;
    readonly lastName: Locator;
    readonly postalCode: Locator;
    readonly continueButton: Locator;
    readonly finishButton: Locator;
    readonly checkoutTitle: Locator;
    readonly successMessage: Locator;

    constructor(page: Page) {
        this.page = page;
        this.firstName = page.locator('[data-test="firstName"]');
        this.lastName = page.locator('[data-test="lastName"]');
        this.postalCode = page.locator('[data-test="postalCode"]');
        this.continueButton = page.locator('[data-test="continue"]');
        this.finishButton = page.locator('[data-test="finish"]');
        this.checkoutTitle = page.locator('.title');
        this.successMessage = page.locator('.complete-header');
    }

    async enterCustomerDetails(first: string, last: string, postal: string) {
        await this.firstName.fill(first);
        await this.lastName.fill(last);
        await this.postalCode.fill(postal);
    }

    async continueCheckout() {
        await this.continueButton.click();
    }

    async verifyCheckoutOverview() {
        await expect(this.checkoutTitle).toHaveText('Checkout: Overview');
    }

    async finishCheckout() {
        await this.finishButton.click();
    }

    async verifyOrderSuccess() {
        await expect(this.successMessage).toHaveText('Thank you for your order!');
    }
}
