# Playwright Cheat Sheet

Шпаргалка по основних можливостях Playwright (TypeScript) для роботи з веб-елементами, очікуваннями, iframe'ами та іншим.

---

## 1. Hooks

```typescript
import { test, expect } from '@playwright/test';

test.describe('User profile', () => {
  test.beforeAll(async () => {
    // Виконується один раз перед усіма тестами в блоці
    console.log('Setup test data');
  });

  test.beforeEach(async ({ page }) => {
    // Виконується перед кожним тестом
    await page.goto('/login');
  });

  test.afterEach(async ({ page }, testInfo) => {
    // Скріншот при падінні тесту
    if (testInfo.status !== testInfo.expectedStatus) {
      await page.screenshot({ path: `failure-${testInfo.title}.png` });
    }
  });

  test.afterAll(async () => {
    console.log('Cleanup');
  });
});
```

---

## 2. Assertions

```typescript
// Element assertions (auto-waiting, рекомендовано)
await expect(page.locator('.title')).toBeVisible();
await expect(page.locator('.title')).toHaveText('Welcome');
await expect(page.locator('input')).toHaveValue('test@mail.com');
await expect(page.locator('.btn')).toBeEnabled();
await expect(page.locator('.item')).toHaveCount(5);

// Page assertions
await expect(page).toHaveURL(/dashboard/);
await expect(page).toHaveTitle('My App');

// Generic assertions
expect(responseBody.status).toBe('success');
expect(users.length).toBeGreaterThan(0);
```

---

## 3. Querying elements

```typescript
// Рекомендовані локатори (за пріоритетом)
page.getByRole('button', { name: 'Submit' });
page.getByLabel('Email');
page.getByPlaceholder('Enter your name');
page.getByText('Sign up');
page.getByTestId('login-btn');

// CSS / XPath (коли нема іншого варіанту)
page.locator('.class-name');
page.locator('#id');
page.locator('xpath=//div[@class="item"]');

// Комбінування та фільтрація
page.locator('.card').filter({ hasText: 'Premium' });
page.locator('li').nth(2);
page.locator('button').last();
```

---

## 4. Traverse between elements

```typescript
// Пошук нащадків
const card = page.locator('.card');
const cardTitle = card.locator('.title'); // дочірній елемент

// Пошук батька/сусідів через XPath
const parent = page.locator('.child').locator('xpath=..');

// locator relative to another locator
const row = page.locator('tr', { hasText: 'John Doe' });
const editBtn = row.locator('button.edit'); // кнопка всередині конкретного рядка
```

---

## 5. iframes

```typescript
// Робота з фреймом
const frame = page.frameLocator('#payment-iframe');
await frame.locator('input[name="cardNumber"]').fill('4111111111111111');

// Якщо фрейм має ім'я
const namedFrame = page.frame({ name: 'checkout-frame' });
await namedFrame?.click('.submit');
```

---

## 6. Waiters

```typescript
// Playwright автоматично чекає на actionability, але іноді треба явно:
await page.waitForSelector('.spinner', { state: 'hidden' });
await page.waitForLoadState('networkidle');
await page.waitForURL('**/dashboard');
await page.waitForResponse(resp => resp.url().includes('/api/user') && resp.status() === 200);

// Кастомна умова
await page.waitForFunction(() => document.querySelectorAll('.item').length > 10);
```

---

## 7. Keyboard actions

```typescript
await page.locator('input').press('Enter');
await page.keyboard.type('Hello world');
await page.keyboard.press('Control+A');
await page.keyboard.press('Tab');
await page.keyboard.down('Shift');
await page.keyboard.up('Shift');
```

---

## 8. Робота з елементами (click, hover, dropdown, drag&drop, scroll)

```typescript
// Click / hover
await page.locator('.btn').click();
await page.locator('.btn').click({ force: true }); // ігнорувати перевірки видимості
await page.locator('.menu-item').hover();

// Dropdown (select)
await page.locator('select#country').selectOption('UA');
await page.locator('select#country').selectOption({ label: 'Ukraine' });

// Drag and drop
await page.locator('#source').dragTo(page.locator('#target'));
// або через API нижчого рівня
await page.locator('#source').hover();
await page.mouse.down();
await page.locator('#target').hover();
await page.mouse.up();

// Scroll
await page.locator('.footer').scrollIntoViewIfNeeded();
await page.mouse.wheel(0, 500);
```

---

## 9. Alerts, dialogs, snackbars

```typescript
// Browser dialog (alert, confirm, prompt)
page.on('dialog', async dialog => {
  console.log(dialog.message()); // текст алерту
  await dialog.accept(); // або dialog.dismiss()
});
await page.locator('.delete-btn').click(); // тригерить alert

// Snackbar / toast (звичайний DOM-елемент)
await expect(page.locator('.snackbar')).toBeVisible();
await expect(page.locator('.snackbar')).toHaveText('Saved successfully');
await expect(page.locator('.snackbar')).toBeHidden({ timeout: 5000 }); // чекаємо, поки зникне
```

---

## Джерела для поглиблення

- [Playwright Locators](https://playwright.dev/docs/locators)
- [Playwright Assertions](https://playwright.dev/docs/test-assertions)
- [Playwright Actions](https://playwright.dev/docs/input)
