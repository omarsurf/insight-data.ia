/**
 * english.spec.ts — Version anglaise (phase 5).
 * Vérifie que les pages anglaises portent leur contenu, sans titre
 * provisoire, que les réserves de faisabilité y figurent et que le
 * formulaire de diagnostic répond en anglais.
 */
import { expect, test } from '@playwright/test';
import { pagePairs } from './pages';

test('aucune page anglaise rédigée n\'affiche de titre provisoire', async ({ page }) => {
  for (const { en } of pagePairs) {
    await page.goto(en);
    await expect(page.getByText('The content of this page arrives in phase 2.'), en).toHaveCount(0);
    await expect(page.getByRole('heading', { level: 1 }), en).toHaveCount(1);
  }
});

test('l\'accueil anglais suit la même trame que l\'accueil français', async ({ page }) => {
  await page.goto('/en');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(/Your company produces data\.\s+Use it to decide\./);
  await expect(page.getByRole('region', { name: 'What we do not promise' }).getByRole('listitem')).toHaveCount(3);
  // Les six étapes du parcours. On compte la présence dans le DOM plutôt que
  // les rôles ARIA : le rail d'onglets n'est rendu visible que sur ordinateur.
  await expect(page.getByRole('region', { name: /From your raw data to better decisions/ }).locator('.journey-rail-item')).toHaveCount(6);
});

test('les réserves de faisabilité figurent en anglais', async ({ page }) => {
  await page.goto('/en/methodology');
  await expect(page.getByText(/We do not guarantee in advance that a model will reach a given accuracy/)).toBeVisible();
  await page.goto('/en/solutions/predict-anticipate');
  await expect(page.getByText(/When the available data is suited to the problem, we can study/)).toBeVisible();
  await expect(page.getByText(/^If the data is insufficient/)).toBeVisible();
  await expect(page.getByRole('heading', { name: 'A Feasibility-First Approach' })).toHaveCount(0);
});

test('le formulaire de diagnostic anglais affiche ses erreurs en anglais', async ({ page }) => {
  await page.goto('/en/assessment');
  await page.waitForLoadState('networkidle');
  await page.getByRole('button', { name: 'Next' }).click();
  await expect(page.getByRole('radio').first()).toHaveAccessibleDescription('Select an answer from the choices provided.');
});

test('la demande anglaise préremplie peut être envoyée telle quelle', async ({ page }) => {
  await page.goto('/en/assessment');
  await page.waitForLoadState('networkidle');
  const form = page.locator('#demande form');

  for (const role of ['radio', 'checkbox', 'radio', 'checkbox', 'checkbox', 'checkbox'] as const) {
    await form.getByRole(role).first().check();
    await form.getByRole('button', { name: 'Next' }).click();
  }

  await form.getByRole('button', { name: 'Skip this question' }).click();
  await form.getByRole('button', { name: 'Skip this question' }).click();
  await form.getByLabel('Full name').fill('Salma Bennani');
  await form.getByLabel('Company', { exact: true }).fill('Atelier Atlas');
  await form.getByLabel('Work email').fill('salma@atelier-atlas.ma');
  await form.getByRole('button', { name: 'Next' }).click();

  await expect(form.getByLabel('Your request', { exact: true })).toHaveValue(/I would like a free assessment/);
  await form.getByLabel(/I agree/).check();
  await form.getByRole('button', { name: 'Send my assessment request' }).click();
  await expect(page.getByRole('heading', { name: 'Your request has been received' })).toBeFocused();
});

test('le sélecteur de langue garde la saisie du formulaire', async ({ page, isMobile }) => {
  test.skip(isMobile, 'Sur mobile, le sélecteur est dans le menu ; ce parcours est couvert par navigation.spec.ts.');
  await page.goto('/fr/diagnostic');
  await page.waitForLoadState('networkidle');
  await page.getByLabel('Autre', { exact: true }).check();
  await page.getByLabel('Précisez votre réponse').fill('Artisanat');
  await page.getByRole('banner').getByRole('link', { name: /English version/ }).click();
  await expect(page).toHaveURL('/en/assessment');
  await expect(page.getByLabel('Please specify your answer')).toHaveValue('Artisanat');
});
