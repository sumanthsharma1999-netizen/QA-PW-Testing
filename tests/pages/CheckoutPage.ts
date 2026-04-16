import { Page, expect } from '@playwright/test';
export class CheckoutPage {
constructor(private page: Page) {}
async startCheckout()
{
await expect(this.page.locator('.title')).toHaveText('Your Cart');
await this.page.click('#checkout');
}
async fillDetails(first: string, last: string, zip: string)
{
await expect(this.page.locator('.title')).toHaveText('Checkout: Your Information');
await this.page.fill('#first-name', first);
await this.page.fill('#last-name', last);
await this.page.fill('#postal-code', zip);
await this.page.click('#continue');
}
async finishOrder()
{
await expect(this.page.locator('.title')).toHaveText('Checkout: Overview');
await this.page.click('#finish');
await expect(this.page.locator('.title')).toHaveText('Checkout: Complete!');
await this.page.click('#back-to-products');
}
}