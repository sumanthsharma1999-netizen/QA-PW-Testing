import { Page, expect } from '@playwright/test';
export class ProductsPage {
constructor(private page: Page) {}
async verifyPage()
{
await expect(this.page.locator('.title')).toHaveText('Products');
}
async sortLowToHigh()
{
await this.page.selectOption('.product_sort_container', { value: 'lohi' });
}
async addSecondProductToCart()
{
await this.page.click("//div[@class='inventory_list']/div[2]//button");
}
async goToCart()
{
await this.page.click('#shopping_cart_container');
}
}