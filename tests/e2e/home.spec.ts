/**
 * home.spec.ts — Page d'accueil française.
 * Vérifie la structure attendue par le PRD (section 6.3) : titre du hero,
 * problème, résultat, six stations menant aux pages solution, preuve et
 * accès au diagnostic.
 */
import { expect, test } from '@playwright/test';

test('l\'accueil présente son titre et un seul titre de niveau 1', async ({ page }) => {
  await page.goto('/fr');
  await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(/Votre entreprise produit des données\.\s+Utilisez-les pour décider\./);
});

test('les six stations mènent chacune à sa page solution', async ({ page }) => {
  await page.goto('/fr');
  const stations = page.getByRole('group', { name: /Six étapes, de la donnée brute/ }).getByRole('listitem');
  await expect(stations).toHaveCount(6);

  await stations.nth(3).getByRole('link').click();
  await expect(page).toHaveURL('/fr/solutions/prevoir-anticiper');
});

test('le diagnostic est accessible depuis le hero et le bas de page, pas depuis l\'en-tête', async ({ page }) => {
  await page.goto('/fr');
  const label = 'Demander un diagnostic gratuit';
  await expect(page.getByRole('banner').getByRole('link', { name: label })).toHaveCount(0);
  await expect(page.getByRole('main').getByRole('link', { name: label })).toHaveCount(2);

  await page.getByRole('main').getByRole('link', { name: label }).first().click();
  await expect(page).toHaveURL('/fr/diagnostic');
});

test('l\'accueil suit la trame problème, résultat, méthode, preuve', async ({ page }) => {
  await page.goto('/fr');
  await expect(page.getByRole('region', { name: 'Ce que disent les directeurs' }).getByRole('listitem')).toHaveCount(3);
  await expect(page.getByRole('region', { name: 'Ce que vous obtenez' }).getByRole('listitem')).toHaveCount(3);
  await expect(page.getByRole('region', { name: 'Partir du problème, pas de la technologie.' }).getByRole('listitem')).toHaveCount(5);

  const proof = page.getByRole('region', { name: 'Ce que nous ne promettons pas' });
  await expect(proof.getByRole('listitem')).toHaveCount(3);
  // Les situations sont présentées comme typiques, jamais comme des cas réels.
  await expect(proof.getByText('Situation typique', { exact: true })).toHaveCount(2);
});
