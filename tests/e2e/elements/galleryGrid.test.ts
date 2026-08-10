import { test, expect } from '@playwright/test';

test.describe('US OB-329 - Component Gallery Grid', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('https://dojo.upexgalaxy.com/');
  });

  // OB-329: TC1 : Verify the component cards in the gallery
  test('OB-329: TC1 : Should display component cards grid', async ({ page }) => {
    //  el grid que se grabo con codegen 
    const gridContainer = page.getByTestId('components-grid');
    const componentCards = gridContainer.locator('[data-testid="component-card"]');
    
    const count = await componentCards.count();

    expect(count).toBeGreaterThanOrEqual(30);;
  });
  
  // OB-329: TC2 : Verify navigation when clicking a component card
  test('OB-329: TC2 : Should navigate to component page on click', async ({ page }) => {
    const firstCard = page.locator('[data-testid="component-card"]').first();

    await firstCard.scrollIntoViewIfNeeded();
    await firstCard.click();
    await expect(page).toHaveURL(/\/components\//);

  });

  // OB-329: TC3 : verify that the component cards have valid text
  test('OB-329: TC3 : Component card should contain valid text label', async ({ page }) => {
    const firstCard = page.locator('[data-testid="component-card"]').first();
    const cardText = await firstCard.innerText();
    
    expect(cardText.trim().length).toBeGreaterThan(0);

  });

});