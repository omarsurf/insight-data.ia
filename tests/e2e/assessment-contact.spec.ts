/**
 * assessment-contact.spec.ts — Pages Diagnostic gratuit et Contact, en français.
 * Vérifie le contenu attendu par le PRD (section 6.3) : cinq volets, sept
 * éléments reçus, quatre phases et périmètre dans le volet repliable, et
 * l'absence de bandeau d'appel sur les deux pages.
 */
import { expect, test } from '@playwright/test';

test('la page Diagnostic détaille les volets, la synthèse, les phases et le périmètre', async ({ page }) => {
  await page.goto('/fr/diagnostic');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Diagnostic gratuit');
  await expect(page.getByRole('heading', { name: 'Que comprend le diagnostic ?' })).toBeHidden();
  await page.getByText('Que se passe-t-il après ma demande ?', { exact: true }).click();
  await expect(page.getByRole('region', { name: 'Que comprend le diagnostic ?' }).getByRole('listitem')).toHaveCount(5);
  await expect(page.getByRole('region', { name: 'Que recevrez-vous ?' }).getByRole('listitem')).toHaveCount(7);
  await expect(page.getByRole('region', { name: 'Comment cela se passe-t-il ?' }).getByRole('listitem')).toHaveCount(4);
  await expect(page.getByText(/font l’objet d’une mission distincte/)).toBeVisible();
});

test('le questionnaire est centré entre l’introduction et le détail', async ({ page }) => {
  await page.goto('/fr/diagnostic');
  const intro = await page.getByRole('heading', { level: 1 }).boundingBox();
  const form = await page.locator('#demande').boundingBox();
  const details = await page.getByText('Que se passe-t-il après ma demande ?', { exact: true }).boundingBox();

  expect(Math.abs(form!.x + form!.width / 2 - page.viewportSize()!.width / 2)).toBeLessThanOrEqual(1);
  expect(form!.y).toBeGreaterThan(intro!.y + intro!.height);
  expect(details!.y).toBeGreaterThan(form!.y + form!.height);
});

test('la transition de question respecte le mouvement réduit', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/fr/diagnostic');
  await page.waitForLoadState('networkidle');
  const radio = page.getByRole('radio').first();
  await expect(radio).toHaveCSS('width', '20px');
  await radio.check();
  await page.getByRole('button', { name: 'Suivant' }).click();

  const question = page.locator('.assessment-step');
  await expect(question).toHaveCSS('animation-name', 'assessment-enter');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(question).toHaveCSS('animation-name', 'none');
});

test('les pages Diagnostic et Contact n\'ont pas de bandeau d\'appel', async ({ page }) => {
  for (const url of ['/fr/diagnostic', '/fr/contact']) {
    await page.goto(url);
    await expect(page.getByRole('main').getByRole('link', { name: 'Demander un diagnostic gratuit' })).toHaveCount(0);
  }
});
