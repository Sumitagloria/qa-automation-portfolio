import { Page } from '@playwright/test';

export class TestHelpers {

    static async navigateTo(
        page: Page,
        url: string
    ): Promise<void> {
        await page.goto(url);
    }

    static async refreshPage(
        page: Page
    ): Promise<void> {
        await page.reload();
    }
}