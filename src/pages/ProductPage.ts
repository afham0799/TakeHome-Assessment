import { Page } from '@playwright/test';
import { productsSelectors } from '../selectors/products.selectors';

export class ProductPage {
  constructor(private page: Page) {}

  async open() {
  await this.page.goto('https://automationexercise.com/products', {
    waitUntil: 'domcontentloaded',
    timeout: 30000
  });

  await this.page.locator('.features_items').first().waitFor({
    state: 'visible',
    timeout: 15000
  });
}

  async filterByWomenDressCategory() {
  const womenCategory = this.page.locator('a:has-text("Women")');
  const dressSubCategory = this.page.locator('a[href="/category_products/1"]');

  await womenCategory.click();

await Promise.all([
  dressSubCategory.click(),
  this.page.waitForSelector('h2:has-text("Women - Dress Products")', { state: 'visible' }),
]);

const featuresItems = this.page.locator('.features_items').first();
  await featuresItems.waitFor({ state: 'visible', timeout: 15000 });
}

  async getFirstProductName(): Promise<string> {
  const firstProductName = this.page.locator('.features_items .productinfo p').first();

  try {
    await firstProductName.waitFor({ state: 'visible', timeout: 10000 });
    return firstProductName.innerText();
  } catch (err) {
    throw new Error('Failed to get first product name. Page may be closed or products not loaded.');
  }
}


  async getFirstProductPrice(): Promise<number> {
    const firstProductPrice = this.page
      .locator(productsSelectors.productPrice)
      .first();

    await firstProductPrice.waitFor({ state: 'visible', timeout: 10000 });

    const text = await firstProductPrice.innerText();
    return Number(text.replace(/[^0-9]/g, ''));
  }

  async addFirstProductToCart() {
    const firstProduct = this.page
      .locator('.features_items .productinfo')
      .first();

    await firstProduct.waitFor({ state: 'visible', timeout: 15000 });
    await firstProduct.hover();

    const addButton = firstProduct.locator('a:has-text("Add to cart")');
    await addButton.waitFor({ state: 'visible', timeout: 10000 });
    await addButton.click();
  }

  async getProductDetailName(): Promise<string> {
  const name = this.page.locator('.product-information h2');
  await name.waitFor({ state: 'visible', timeout: 10000 });
  return name.innerText();
}

async getProductDetailPrice(): Promise<number> {
  const price = this.page.locator('.product-information span span');
  await price.waitFor({ state: 'visible', timeout: 10000 });
  const text = await price.innerText();
  return Number(text.replace(/[^0-9]/g, ''));
}

async waitForAddToCartModal() {
  const modal = this.page.locator('#cartModal'); 
  if (await modal.isVisible()) {
    await this.page.locator('#cartModal .close').click();
    await modal.waitFor({ state: 'detached', timeout: 5000 });
  }
}

}
