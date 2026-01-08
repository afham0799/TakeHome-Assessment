import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ProductPage } from '../pages/ProductPage';
import { CartPage } from '../pages/CartPage';

const EMAIL = 'khaireez123@gmail.com'; 
const PASSWORD = 'Khaireez123'; 
test('Full flow', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const productPage = new ProductPage(page);
  const cartPage = new CartPage(page);

  // 1️ Login
  await loginPage.open();
  await loginPage.login(EMAIL, PASSWORD);

  // 2️ Products page → filter → first product
  await productPage.open();
  await productPage.filterByWomenDressCategory();

  const firstName = await productPage.getFirstProductName();
  const firstPrice = await productPage.getFirstProductPrice();

  // 3️ Add first product to cart
  await productPage.addFirstProductToCart();
  await productPage.waitForAddToCartModal();

  // 4️ Verify cart
  await cartPage.open();
  await cartPage.waitForCartToLoad(); // make sure this waits for items to appear

const items = await cartPage.getCartItems();
const normalize = (s: string) => s.replace(/[^a-z0-9]/gi, '').toLowerCase();

const cartItem = items.find(i => 
  i.name.toLowerCase().includes(firstName.toLowerCase()) ||
  firstName.toLowerCase().includes(i.name.toLowerCase())
);
console.log('Cart items:', items);
console.log('First product name:', firstName);

expect(cartItem).toBeDefined();
expect(cartItem!.price).toBe(firstPrice);
  // 5️ Go back to products page and verify filtered results still valid
  await productPage.open();
  await productPage.filterByWomenDressCategory();
  const filteredFirstName = await productPage.getFirstProductName();
  expect(filteredFirstName).toBe(firstName);

  // 6️ View another product detail and add to cart
  await productPage.waitForAddToCartModal();
  await page.locator('a:has-text("View Product")').nth(1).click();

await expect(page).toHaveURL(/product_details/);

const secondName = await productPage.getProductDetailName();
const secondPrice = await productPage.getProductDetailPrice();

await page.locator('button:has-text("Add to cart")').click();


const detailName = await productPage.getProductDetailName();
const detailPrice = await productPage.getProductDetailPrice();

expect(detailName).toBeDefined();
expect(detailPrice).toBeGreaterThan(0);


  // 7️ Open Cart, remove first added item, verify
  await cartPage.open();

  const itemsBeforeRemoval = await cartPage.getCartItems();

  await cartPage.removeItemByName(firstName);

  await expect
    .poll(async () => {
      const items = await cartPage.getCartItems();
      return items.some(i => i.name === firstName) ? 1 : 0;
    })
    .toBe(0);

  // 8️ Proceed to Checkout → enter payment details
  await cartPage.checkout();

  await page.locator('a:has-text("Place Order")').click();

  await page.locator('input[name="name_on_card"]').waitFor({ state: 'visible' });

  await page.fill('input[name="name_on_card"]', 'Khaireez');
  await page.fill('input[name="card_number"]', '4111111111111111');
  await page.fill('input[name="cvc"]', '123');
  await page.fill('input[name="expiry_month"]', '12');
  await page.fill('input[name="expiry_year"]', '27');

  // 9️ Place order
  await Promise.all([
    page.waitForURL(/payment_done\/\d+/),
    page.locator('button[data-qa="pay-button"]').click()
  ]);

  await expect(
    page.locator('h2:has-text("Order Placed!")')
  ).toBeVisible();

  await expect(
    page.locator('p:has-text("Congratulations!")')
  ).toBeVisible();

  await page.locator('a:has-text("Continue")').click();

});
