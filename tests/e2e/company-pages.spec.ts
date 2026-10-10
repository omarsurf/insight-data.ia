/**
 * company-pages.spec.ts — Pages Secteurs, Collaboration et À propos, en français.
 * Vérifie la structure attendue par le PRD (section 6.3) et la présence des
 * mises en garde de faisabilité en texte courant.
 */
import { expect, test } from '@playwright/test';

test('la page Secteurs présente six secteurs et son avertissement de faisabilité', async ({ page }) => {
  await page.goto('/fr/secteurs');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Où vos données peuvent servir');
  await expect(page.getByRole('main').getByRole('heading', { level: 2 })).toHaveCount(7);
  await expect(page.getByText(/La faisabilité de chaque projet est évaluée/)).toBeVisible();
});

test('la page Collaboration présente quatre modalités', async ({ page }) => {
  await page.goto('/fr/collaboration');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Quatre façons de travailler ensemble');
  await expect(page.getByRole('main').getByRole('heading', { level: 2 })).toHaveCount(5);
});

test('la page À propos réunit le constat, la conviction, la manière de travailler et le fondateur', async ({ page }) => {
  await page.goto('/fr/a-propos');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Évaluer avant de promettre');
  await expect(page.getByText(/C’est ce constat qui est à l’origine de la société/)).toBeVisible();
  await expect(page.getByRole('region', { name: 'Un moyen, pas un objectif' }).getByRole('listitem')).toHaveCount(3);
  await expect(page.getByText(/Nous ne recommandons pas une technologie simplement parce qu’elle existe/)).toBeVisible();
  await expect(page.getByRole('region', { name: 'Des solutions concrètes. Des progrès mesurables.' }).getByRole('listitem')).toHaveCount(8);
  await expect(page.getByRole('heading', { name: 'Un fondateur, ingénieur en IA et Machine Learning' })).toBeVisible();
  // La page ne reprend pas le parcours en six stations de l'accueil.
  await expect(page.locator('.scene-list')).toHaveCount(0);
});
