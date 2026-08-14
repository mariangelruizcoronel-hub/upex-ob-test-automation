
import { test, expect } from '@playwright/test';

test.describe('US OB-1: Login de Usuarios', () => {

  test.beforeEach(async ({ page }) => {
    // Navegamos a la página principal
    await page.goto('https://dojo.upexgalaxy.com/');
    
    await page.getByText('Login', { exact: true }).click();
  });

  test('OB1:TC01: Successful login', async ({ page }) => {
    // Rellenamos el correo y la contraseña usando getByTestId
    await page.getByTestId('login-email-input').fill('curlybeehouse@gmail.com');
    await page.getByTestId('login-password-input').fill('Mary1234');
    
    
    await page.getByTestId('login-submit-button').click();

    await expect(page).toHaveURL(/.*dashboard/);
  });


test('OB1:TC02: Wrong password', async ({ page }) => {
    await page.getByTestId('login-email-input').fill('curlybeehouse@gmail.com');
    await page.getByTestId('login-password-input').fill('WrongPassword123');

    await page.getByTestId('login-submit-button').click();

    await expect(page.locator(':text("Invalid email or password")')).toBeVisible();
    await expect(page).not.toHaveURL(/.*dashboard/);
  });

  test('OB1:TC03: Non-existent email', async ({ page }) => {
    await page.getByTestId('login-email-input').fill('usuarionoexistente11@gmail.com');
    await page.getByTestId('login-password-input').fill('Mary1234');
    await page.getByTestId('login-submit-button').click();

    await expect (page.locator(':text("Invalid email or password")')).toBeVisible();
    await expect(page).not.toHaveURL(/.*dashboard/);
  });

  test('OB1:TC04: Demo credentials copy', async ({ page, context }) => {
    // Otorgamos permisos de portapapeles al contexto del navegador
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    
    // Hacemos clic en el botón para copiar el email
    await page.getByTestId('copy-email-button').click();
    
    // Obtenemos el contenido del portapapeles
    const handle = await page.evaluateHandle(() => navigator.clipboard.readText());
    const clipboardContent = await handle.jsonValue();
    
    // Validamos que el texto copiado contenga exactamente el formato de demo
    expect(clipboardContent).toEqual('testuser@upex.dev');
  });

  test('OB1:TC05: Already authenticated redirect', async ({ page }) => {
    // 1. Iniciamos sesión exitosamente primero para crear la sesión
    await page.getByTestId('login-email-input').fill('curlybeehouse@gmail.com');
    await page.getByTestId('login-password-input').fill('Mary1234');
    await page.getByTestId('login-submit-button').click();

    // Confirmamos que ingresó al Dashboard
    await expect(page).toHaveURL(/.*dashboard/);

    // 2. Intentamos navegar manualmente a la página de login estando autenticados
    await page.goto('https://dojo.upexgalaxy.com/login');

    // 3. Verificamos que el sistema no lo permita y lo redirija de vuelta al Dashboard
    await expect(page).toHaveURL(/.*dashboard/);
  });

});
