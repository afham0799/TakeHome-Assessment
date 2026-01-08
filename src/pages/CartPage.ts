import { Page } from '@playwright/test';
import { cartSelectors } from '../selectors/cart.selectors';

export class CartPage {
  constructor(private page: Page) {}

  async open() {
    await this.page.goto('https://automationexercise.com/view_cart', { waitUntil: 'domcontentloaded',
      timeout: 30000 });
  }

  async getCartItems() {
  const rows = await this.page.$$('table tr:has(td)');
  const items = [];

  for (const row of rows) {
    const nameEl = await row.$('td:nth-child(2) h4 a');
    if (!nameEl) continue; 

    const name = (await nameEl.textContent())?.trim() || '';

    const priceText = (await row.$eval('td:nth-child(3)', el => el.textContent))?.trim() || '';
    const price = parseInt(priceText.replace('Rs. ', ''), 10);

    items.push({ name, price });
  }

  return items;
}
  async waitForCartToLoad() {
    await this.page.waitForSelector('table tr td'); 
}

  async removeFirstItem() {
    const firstRow = this.page.locator('table tr:has(td)').first();
    await firstRow.waitFor({ state: 'visible', timeout: 5000 });

    const removeBtn = firstRow.locator('td:last-child button');
    await removeBtn.waitFor({ state: 'visible', timeout: 5000 });
    await removeBtn.click();

    await firstRow.waitFor({ state: 'detached', timeout: 5000 });
  }

  async removeItemByName(name: string) {
  const row = this.page.locator('table tr').filter({
    has: this.page.locator(`td >> text="${name}"`)
  });

  await row.waitFor({ state: 'visible', timeout: 10000 });

  const removeBtn = row.locator('td:last-child a.cart_quantity_delete');
  await removeBtn.waitFor({ state: 'visible', timeout: 5000 });

  await removeBtn.click();

  await removeBtn.waitFor({ state: 'hidden', timeout: 10000 });
}

  async checkout() {
  await Promise.all([
    this.page.waitForURL(/checkout/),
    this.page.locator('a:has-text("Proceed To Checkout")').click()
  ]);
}

}
