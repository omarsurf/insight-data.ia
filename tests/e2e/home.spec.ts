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

test('les six étapes du parcours mènent chacune à leur page solution', async ({ page, isMobile }) => {
  await page.goto('/fr');
  const scene = page.getByRole('region', { name: /De vos données brutes à de meilleures décisions/ });

  if (isMobile) {
    // Mobile : accordéon. Six items, une seule étape ouverte à la fois.
    const items = scene.locator('.journey-stack-item');
    await expect(items).toHaveCount(6);
    await items.nth(3).locator('.journey-stack-head').click();
    const panel = page.locator('#scene-mobile-panel-04');
    await expect(panel).toBeVisible();
    await panel.getByRole('link', { name: /Voir cette solution/ }).click();
  } else {
    // Desktop : six onglets dans l'index sticky, panneau unique à droite.
    const tabs = scene.getByRole('tab');
    await expect(tabs).toHaveCount(6);
    await tabs.nth(3).click();
    const panel = page.locator('#scene-panel-04');
    await expect(panel).toBeVisible();
    await panel.getByRole('link', { name: /Voir cette solution/ }).click();
  }
  await expect(page).toHaveURL('/fr/solutions/prevoir-anticiper');
});

test('le diagnostic est accessible depuis le hero et le bas de page, pas depuis l\'en-tête', async ({ page }) => {
  await page.goto('/fr');
  const label = 'Demander un diagnostic gratuit';
  await expect(page.getByRole('banner').getByRole('link', { name: /diagnostic/i })).toHaveCount(0);
  await expect(page.getByRole('main').getByRole('link', { name: label })).toHaveCount(2);

  await page.getByRole('main').getByRole('link', { name: label }).first().click();
  await expect(page).toHaveURL('/fr/diagnostic');
});

test('le hero occupe toute la fenêtre à l\'ouverture et porte ses deux boutons', async ({ page }) => {
  await page.goto('/fr');
  const hero = page.getByRole('region', { name: /Votre entreprise produit des données/ });
  await expect(hero.getByRole('link')).toHaveCount(2);
  // Le fond animé est décoratif : il est caché aux lecteurs d'écran.
  await expect(hero.locator('canvas')).toHaveAttribute('aria-hidden', 'true');

  const box = await hero.boundingBox();
  const viewport = page.viewportSize()!;
  expect(box!.y).toBe(0);
  expect(box!.height).toBeGreaterThanOrEqual(viewport.height);
});

test('l\'accueil suit la trame situations → résultats, méthode, preuve', async ({ page }) => {
  await page.goto('/fr');

  // La section fusionnée contient exactement six transformations, une par domaine.
  const transformations = page.getByRole('region', { name: 'Vos défis opérationnels. Nos solutions concrètes.' });
  await expect(transformations.getByRole('listitem')).toHaveCount(6);

  // Les anciennes sections séparées ne doivent plus exister.
  await expect(page.getByRole('region', { name: 'Ce que disent les directeurs' })).toHaveCount(0);
  await expect(page.getByRole('region', { name: 'Ce que vous obtenez' })).toHaveCount(0);

  await expect(page.getByRole('region', { name: 'Partir du problème, pas de la technologie.' }).getByRole('listitem')).toHaveCount(5);

  const proof = page.getByRole('region', { name: 'Ce que nous ne promettons pas' });
  await expect(proof.getByRole('listitem')).toHaveCount(3);
  // Les situations sont présentées comme typiques, jamais comme des cas réels.
  await expect(proof.getByText('Situation typique', { exact: true })).toHaveCount(2);
});
