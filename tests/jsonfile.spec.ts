import { test, expect } from '@playwright/test';
import jasonfile from '../tests/jsonFile.json'
test('Login @smok', async ({ page }) => {
  const name= jasonfile.passengers[0].lastName;
  const name1= jasonfile.passengers[1].lastName;
  console.log(name)
  console.log(name1)
});