
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';
import { LOGIN_DATA } from '../data/loginData';

test.describe('US OB-1: Login de Usuarios', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.navigateToHome(LOGIN_DATA.baseUrl);
  });

  test('OB1:TC01: Successful login', async ({ page }) => {
    await loginPage.login(
      LOGIN_DATA.credentials.valid.email,
      LOGIN_DATA.credentials.valid.password
    );

    await expect(page).toHaveURL(LOGIN_DATA.routes.dashboard);
  });

  test('OB1:TC02: Wrong password', async ({ page }) => {
    await loginPage.login(
      LOGIN_DATA.credentials.invalidPassword.email,
      LOGIN_DATA.credentials.invalidPassword.password
    );

    await loginPage.verifyErrorMessageVisible();
    await expect(page).not.toHaveURL(LOGIN_DATA.routes.dashboard);
  });

  test('OB1:TC03: Non-existent email', async ({ page }) => {
    await loginPage.login(
      LOGIN_DATA.credentials.nonExistentUser.email,
      LOGIN_DATA.credentials.nonExistentUser.password
    );

    await loginPage.verifyErrorMessageVisible();
    await expect(page).not.toHaveURL(LOGIN_DATA.routes.dashboard);
  });

  test('OB1:TC04: Demo credentials copy', async ({ page, context }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    
    await loginPage.clickCopyEmail();

    const handle = await page.evaluateHandle(() => navigator.clipboard.readText());
    const clipboardContent = await handle.jsonValue();

    expect(clipboardContent).toEqual(LOGIN_DATA.expected.demoEmail);
  });

  test('OB1:TC05: Already authenticated redirect', async ({ page }) => {
    // 1. Iniciamos sesión exitosamente
    await loginPage.login(
      LOGIN_DATA.credentials.valid.email,
      LOGIN_DATA.credentials.valid.password
    );
    await expect(page).toHaveURL(LOGIN_DATA.routes.dashboard);

    // 2. Intentamos navegar manualmente a la página de login
    await page.goto(LOGIN_DATA.loginUrl);

    // 3. Verificamos la redirección automática al Dashboard
    await expect(page).toHaveURL(LOGIN_DATA.routes.dashboard);
  });
});
