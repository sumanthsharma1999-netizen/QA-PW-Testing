import {test as base, Page } from '@playwright/test';

interface MyFixtures{
loginpage:Page;
}

export const test = base.extend<MyFixtures>({
  loginpage: async ({ page }, use )=>{

await page.goto('https://www.saucedemo.com/')
await page.fill('#user-name','standard_user');
await page.fill('#password','secret_sauce');
await page.click('#login-button');
await use(page);

  },
});