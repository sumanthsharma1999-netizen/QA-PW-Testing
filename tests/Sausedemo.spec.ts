import { test } from '@playwright/test';
import { LoginPage } from './pages/loginPage';
import { ProductsPage } from './pages/ProductPage';
import { CheckoutPage } from './pages/CheckoutPage';
test('saucedemo - login with standard_user', async ({ page }) => {
  
const loginPage = new LoginPage(page);
const productsPage = new ProductsPage(page);
const checkoutPage = new CheckoutPage(page);

await loginPage.goto();
await loginPage.login('standard_user', 'secret_sauce');

await productsPage.verifyPage();
await productsPage.sortLowToHigh();
await productsPage.addSecondProductToCart();
await productsPage.goToCart();

await checkoutPage.startCheckout();
await checkoutPage.fillDetails('Sandesh', 'G', '07304');
await checkoutPage.finishOrder();
});