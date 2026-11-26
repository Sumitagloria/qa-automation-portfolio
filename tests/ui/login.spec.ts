import { test, expect } from '../../fixtures/base.fixture';
import users from '../../test-data/users.json';

test.describe('SauceDemo Login Tests', () => {

    test.beforeEach(async ({ loginPage }) => {
        await loginPage.navigateToLoginPage();
    });

    test('TC001 - Valid login', async ({ page, loginPage }) => {

        await loginPage.login(
            users.validUser.username,
            users.validUser.password
        );

        await expect(page).toHaveURL(/inventory.html/);
        await expect(page.locator('.title'))
            .toHaveText('Products');
    });
});