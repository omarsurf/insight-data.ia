/**
 * motion.spec.ts — Scène interactive du parcours et animations de la phase 3.
 * Vérifie l'interaction par onglets, le respect du mouvement réduit (règle A3)
 * et la lisibilité sans JavaScript (règle A4).
 */
import { expect, test } from '@playwright/test';

test('sur ordinateur, le rail des étapes pilote la fiche affichée', async ({ page, isMobile }) => {
  test.skip(isMobile, 'Test de bureau.');
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/fr');

  // Étape 01 active par défaut.
  await expect(page.locator('#scene-tab-01')).toHaveAttribute('aria-selected', 'true');
  await expect(page.locator('#scene-panel-01')).toBeVisible();

  // Cliquer sur l'étape 04 affiche sa fiche et masque la précédente.
  await page.locator('#scene-tab-04').click();
  await expect(page.locator('#scene-tab-04')).toHaveAttribute('aria-selected', 'true');
  await expect(page.locator('#scene-panel-04')).toBeVisible();
  // Les six fiches restent dans le DOM (sémantique d'onglets) ; une seule est visible.
  await expect(page.locator('#scene-panel-01')).toBeHidden();

  // Le rail marque la progression : les étapes 01 à 04 sont franchies, pas la 05.
  await expect(page.locator('.journey-rail-item').nth(3)).toHaveClass(/is-reached/);
  await expect(page.locator('.journey-rail-item').nth(4)).not.toHaveClass(/is-reached/);
});

test('la section parcours tient dans une fenêtre d\'ordinateur portable', async ({ page, isMobile }) => {
  test.skip(isMobile, 'Test de bureau.');
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.goto('/fr');

  const section = page.getByRole('region', { name: /De vos données brutes à de meilleures décisions/ });
  await section.scrollIntoViewIfNeeded();

  // Le rail des étapes et la fiche active sont visibles.
  await expect(page.locator('.journey-rail')).toBeVisible();
  await expect(page.locator('.journey-card').first()).toBeVisible();

  // Pas de défilement horizontal sur cette largeur.
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
  expect(overflow).toBe(false);
});

test('avec le mouvement réduit, rien ne bouge', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/fr');

  const animated = await page.evaluate(() =>
    [...document.querySelectorAll('.hero-line, .hero-trace, .reveal, .draw')]
      .filter((element) => getComputedStyle(element).animationName !== 'none').length,
  );
  expect(animated).toBe(0);
  await expect(page.locator('.reveal-pending, .draw-pending')).toHaveCount(0);
});

test('sans JavaScript, tout le contenu de l\'accueil est lisible', async ({ browser, isMobile }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto('/fr');

  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();

  if (isMobile) {
    // Mobile : le rail est masqué, la liste repliée porte le parcours. Les six
    // étapes sont présentes et la première est ouverte dès le rendu serveur.
    await expect(page.locator('.journey-stack-item')).toHaveCount(6);
    await expect(page.locator('#scene-mobile-panel-01')).toBeVisible();
  } else {
    // Ordinateur : les six onglets du rail sont rendus côté serveur et la
    // première fiche est visible sans script.
    await expect(page.getByRole('tab')).toHaveCount(6);
    await expect(page.locator('#scene-panel-01')).toBeVisible();
  }

  // Aucun élément n'est masqué par une classe que seul le script pose.
  await expect(page.locator('.reveal-pending, .draw-pending')).toHaveCount(0);

  // La dernière section devient pleinement visible une fois à l'écran.
  const last = page.getByRole('heading', { name: 'Commencez par un diagnostic gratuit' });
  await last.scrollIntoViewIfNeeded();
  await expect(last).toBeVisible();
  await context.close();
});
