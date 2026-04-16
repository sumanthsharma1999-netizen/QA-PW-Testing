import {test } from './Fixtures';

test('Product Page', async ({ loginpage }) => {
  await loginpage.selectOption('.product_sort_container','hilo');
});