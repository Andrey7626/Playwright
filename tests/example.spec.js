const { test, expect } = require("@playwright/test");
const { email, password } = require("../user.js");

test.describe("Авторизация на netology.ru", () => {
  
  test("Тест 1: Успешная авторизация", async ({ page }) => {
    
    await page.goto('https://netology.ru/?modal=sign_in');
    const cookieButton = page.locator(
      '[data-testid="cookies-submit-btn"]'
    );

    if (await cookieButton.isVisible()) {
      await cookieButton.click();
    }

    await page
      .getByText("Другие способы входа", { exact: true })
      .click();

    const emailButton = page.getByText("Войти по почте", {
      exact: true,
    });

    await expect(emailButton).toBeVisible();
    await emailButton.click();

    await page.locator('input[type="email"]').fill(email);
    await page.locator('input[type="password"]').fill(password);

    const loginButton = page.getByTestId("login-submit-btn");
    await expect(loginButton).toBeEnabled();
    await loginButton.click();

    });
});