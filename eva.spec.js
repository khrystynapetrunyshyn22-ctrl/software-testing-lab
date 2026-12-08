// Підключаємо необхідні модулі з бібліотеки Playwright
const { test, expect } = require('@playwright/test');

test('Автоматизована перевірка сайту EVA', async ({ page }) => {
  // 1. Відкриваємо головну сторінку інтернет-магазину EVA
  await page.goto('https://eva.ua/ua/', { waitUntil: 'domcontentloaded' });

  // Перевірка 1: Переконуємося, що сторінка відкрилася і в заголовку є назва "EVA"
  await expect(page).toHaveTitle(/EVA/i);

  // Перевірка 2: Знаходимо поле пошуку товарів на сторінці та перевіряємо, що воно видиме
  const searchInput = page.locator('input[type="search"], input[placeholder*="Пошук"]').first();
  await expect(searchInput).toBeVisible();

  // Перевірка 3: Вводимо в пошук слово "шампунь", натискаємо Enter та перевіряємо перехід на сторінку результатів
  await searchInput.fill('шампунь');
  await searchInput.press('Enter');
  await expect(page).toHaveURL(/search|q=/i);
});