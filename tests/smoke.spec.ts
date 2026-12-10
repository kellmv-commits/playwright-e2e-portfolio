import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

// Smoke: garante que a aplicação está no ar antes dos demais testes.
test('tela de login carrega', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();

  await expect(page).toHaveTitle('Swag Labs');
  await expect(loginPage.loginButton).toBeVisible();
});
