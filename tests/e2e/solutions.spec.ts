/**
 * solutions.spec.ts — Page Solutions et pages de domaine, en français.
 * Vérifie les six cartes, le gabarit commun (PRD, section 6.3), les blocs
 * propres aux domaines 04 et 06, et la navigation entre domaines.
 */
import { expect, test } from '@playwright/test';

test('la page Solutions présente six cartes menant aux domaines', async ({ page }) => {
  await page.goto('/fr/solutions');
  const cards = page.getByRole('main').locator('a.card');
  await expect(cards).toHaveCount(6);

  await cards.nth(1).click();
  await expect(page).toHaveURL('/fr/solutions/visualiser-piloter-performance');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Visualiser et piloter la performance');
});

test('chaque page de domaine liste dix capacités, un exemple et un objectif', async ({ page }) => {
  for (const slug of ['organiser-connecter-donnees', 'analyser-comprendre', 'automatiser-integrer']) {
    await page.goto(`/fr/solutions/${slug}`);
    // La fiche de capacités est la seule liste ordonnée hors du fil d'Ariane.
    await expect(page.getByRole('main').locator('ol:not(.crumbs) > li')).toHaveCount(10);
    await expect(page.getByText('Exemple d’application')).toBeVisible();
    await expect(page.getByText(/^Notre objectif/)).toBeVisible();
  }
});

test('le domaine 04 indique quoi faire si les données sont insuffisantes', async ({ page }) => {
  await page.goto('/fr/solutions/prevoir-anticiper');
  await expect(page.getByText(/^Si les données sont insuffisantes/)).toBeVisible();
  await expect(page.getByRole('heading', { name: 'La faisabilité d’abord' })).toHaveCount(0);
});

test('le domaine 06 porte ses deux sous-sections', async ({ page }) => {
  await page.goto('/fr/solutions/innover-intelligence-artificielle');
  await expect(page.getByRole('heading', { name: 'Vision par ordinateur industrielle' })).toBeVisible();
  await expect(page.getByRole('heading', { name: /IA générative/ })).toBeVisible();
});

test('le fil d\'Ariane et la navigation relient les six domaines en boucle', async ({ page }) => {
  await page.goto('/fr/solutions/innover-intelligence-artificielle');
  const crumbs = page.getByRole('navigation', { name: 'Les six domaines du parcours' }).getByRole('link');
  await expect(crumbs).toHaveCount(6);
  await expect(crumbs.nth(5)).toHaveAttribute('aria-current', 'page');

  // Depuis le domaine 06, « suivant » revient au domaine 01.
  await page.getByRole('link', { name: /Domaine suivant/ }).click();
  await expect(page).toHaveURL('/fr/solutions/organiser-connecter-donnees');
});


/** Les six domaines : page dans chaque langue, titre d'introduction, et présence de chiffres dans l'écran (03 seulement). */
const domains = [
  { fr: '/fr/solutions/organiser-connecter-donnees', en: '/en/solutions/organize-connect-data', frTitle: 'Une base commune, au lieu de fichiers dispersés', enTitle: 'One shared base instead of scattered files', digits: false },
  { fr: '/fr/solutions/visualiser-piloter-performance', en: '/en/solutions/visualize-monitor-performance', frTitle: 'Vos indicateurs dans un seul tableau de bord', enTitle: 'Your indicators in a single dashboard', digits: false },
  { fr: '/fr/solutions/analyser-comprendre', en: '/en/solutions/analyze-understand', frTitle: 'Savoir pourquoi un résultat change', enTitle: 'Know why a result changes', digits: true },
  { fr: '/fr/solutions/prevoir-anticiper', en: '/en/solutions/predict-anticipate', frTitle: 'Prévoir à partir de votre historique', enTitle: 'Forecast from your historical data', digits: false },
  { fr: '/fr/solutions/automatiser-integrer', en: '/en/solutions/automate-integrate', frTitle: 'Moins de ressaisie, moins d’oublis', enTitle: 'Less re-entry, fewer oversights', digits: false },
  { fr: '/fr/solutions/innover-intelligence-artificielle', en: '/en/solutions/innovate-with-ai', frTitle: 'L’IA, quand elle répond à un usage précis', enTitle: 'AI, when it serves a specific use', digits: false },
];

for (const locale of ['fr', 'en'] as const) {
  for (const domain of domains) {
    const url = domain[locale];
    const title = locale === 'fr' ? domain.frTitle : domain.enTitle;

    test(`${url} : titre, filet, texte, écran animé, puis la liste des capacités, aux mêmes espacements`, async ({ page }) => {
      await page.setViewportSize({ width: 1440, height: 900 });
      await page.goto(url);

      const screen = page.locator('.screen');
      await expect(screen).toBeVisible();
      await expect(screen).toHaveAttribute('role', 'img');

      // Ordre vertical et espacements communs : 24 px, 32 px, 40 px, puis au moins 60 px avant la liste.
      const heading = await page.getByText(title, { exact: true }).boundingBox();
      const rule = await page.locator('main hr').first().boundingBox();
      const text = await page.locator('main hr').first().locator('xpath=following-sibling::div[1]').boundingBox();
      const box = await screen.boundingBox();
      const list = await page.getByRole('main').locator('ol:not(.crumbs)').first().boundingBox();
      expect(rule!.height).toBeLessThanOrEqual(1);
      expect(Math.abs(rule!.y - (heading!.y + heading!.height) - 24)).toBeLessThanOrEqual(3);
      expect(Math.abs(text!.y - (rule!.y + rule!.height) - 32)).toBeLessThanOrEqual(2);
      expect(Math.abs(box!.y - (text!.y + text!.height) - 40)).toBeLessThanOrEqual(2);
      expect(list!.y - (box!.y + box!.height)).toBeGreaterThanOrEqual(60);

      // Écran large (1100 px au plus), au ratio de l'écran, aligné sur le titre.
      // 8 colonnes sur 12 en mode centré (D12) : ≈ 738 px à 1440×900, pas 800+.
      expect(box!.width).toBeGreaterThan(700);
      expect(box!.width).toBeLessThanOrEqual(1100);
      const view = await page.locator('.screen-view').boundingBox();
      expect(Math.abs(view!.width / view!.height - 900 / 531)).toBeLessThan(0.01);
      expect(Math.abs(box!.x - rule!.x)).toBeLessThanOrEqual(1);

      // Aucun chiffre dans les nouveaux écrans (règle E4).
      if (!domain.digits) await expect(screen).not.toContainText(/\d/);
    });

    test(`${url} : pas de défilement horizontal, écran entier`, async ({ page }) => {
      for (const width of [1280, 768, 390, 320]) {
        await page.setViewportSize({ width, height: 900 });
        await page.goto(url);
        expect(await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)).toBe(false);
        const box = await page.locator('.screen-frame').boundingBox();
        expect(box!.x).toBeGreaterThanOrEqual(0);
        expect(box!.x + box!.width).toBeLessThanOrEqual(width);
      }
    });
  }
}

test('les écrans animés s\'arrêtent avec le mouvement réduit et gardent leur dessin complet', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const domain of domains) {
    await page.goto(domain.fr);
    const moving = await page.evaluate(() => document.querySelector('.screen')!.getAnimations({ subtree: true }).length);
    expect(moving).toBe(0);
    // L'état de base est l'état final : aucun élément du dessin n'est masqué.
    const hidden = await page.evaluate(() =>
      [...document.querySelectorAll('.screen .s-fade, .screen .s-rise, .screen .s-pop, .screen .s-grow, .screen .s-draw')]
        .filter((element) => getComputedStyle(element).opacity === '0').length);
    expect(hidden).toBe(0);
  }
});

test('les écrans animés tournent sans mouvement réduit', async ({ page }) => {
  await page.goto('/fr/solutions/prevoir-anticiper');
  await page.waitForTimeout(800);
  const running = await page.evaluate(() => document.querySelector('.screen')!.getAnimations({ subtree: true }).filter((a) => a.playState === 'running').length);
  expect(running).toBeGreaterThan(10);
});

test('un écran arrivé après le chargement est mis à l\'échelle de son cadre', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/fr/solutions/organiser-connecter-donnees');
  await expect(page.locator('.screen')).toBeVisible();

  // Le contenu des pages de domaine est prérendu partiellement : l'écran peut entrer
  // dans le DOM après le script d'échelle. On reproduit cette arrivée tardive en
  // remplaçant l'écran par une copie dépourvue d'échelle.
  await page.evaluate(() => {
    const screen = document.querySelector('.screen')!;
    const parent = screen.parentElement!;
    const copy = screen.cloneNode(true) as HTMLElement;
    copy.querySelector<HTMLElement>('.screen-canvas')!.style.transform = '';
    screen.remove();
    parent.append(copy);
  });

  // Le dessin remplit la largeur de son cadre, et non la moitié (repli scale(0.5)).
  await expect
    .poll(async () => {
      const view = await page.locator('.screen-view').boundingBox();
      const canvas = await page.locator('.screen-canvas').boundingBox();
      return Math.abs(view!.width - canvas!.width);
    })
    .toBeLessThanOrEqual(2);
});
