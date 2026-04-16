import { expect, test } from '@playwright/test';
test('Groupingconcept @smoke', async({page})=>{
await page.goto('https://www.amazon.in/');
await page.click('@tetet)')
});