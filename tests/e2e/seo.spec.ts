/**
 * seo.spec.ts — Référencement et pages d'erreur (PRD, section 9.4).
 * Vérifie les descriptions, le plan du site, les consignes aux robots, les
 * données structurées, les images Open Graph et la page 404.
 */
import { expect, test } from '@playwright/test';
import { pagePairs } from './pages';

const urls = pagePairs.flatMap((pair) => [pair.fr, pair.en]);

test('chaque URL a un titre et une description qui lui sont propres', async ({ page }) => {
  // Par langue : « Solutions » et « Contact » s'écrivent de la même façon dans les deux.
  for (const locale of ['fr', 'en'] as const) {
    const titles = new Set<string>();
    const descriptions = new Set<string>();

    for (const pair of pagePairs) {
      await page.goto(pair[locale]);
      const description = await page.locator('meta[name="description"]').getAttribute('content');
      expect(description, pair[locale]).toBeTruthy();
      // Repère de longueur : au-delà, les moteurs de recherche tronquent la description.
      expect(description!.length, pair[locale]).toBeLessThanOrEqual(160);
      titles.add(await page.title());
      descriptions.add(description!);
    }
    expect(titles.size).toBe(pagePairs.length);
    expect(descriptions.size).toBe(pagePairs.length);
  }
});

test('le plan du site liste les 32 URL avec leurs alternatives de langue', async ({ request }) => {
  const xml = await (await request.get('/sitemap.xml')).text();
  expect(xml.match(/<url>/g)).toHaveLength(urls.length);
  for (const url of urls) expect(xml, url).toContain(`${url}</loc>`);
  expect(xml).toContain('hreflang="x-default"');
});

test('les robots sont autorisés et connaissent le plan du site', async ({ request }) => {
  const text = await (await request.get('/robots.txt')).text();
  expect(text).toContain('Allow: /');
  expect(text).toContain('/sitemap.xml');
});

test('une page solution porte ses données structurées', async ({ page }) => {
  await page.goto('/fr/solutions/prevoir-anticiper');
  const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
  const types = blocks.map((block) => JSON.parse(block)['@type']);
  expect(types.sort()).toEqual(['BreadcrumbList', 'Organization', 'Service']);
});

test('l\'image Open Graph d\'une page se charge', async ({ page, request }) => {
  await page.goto('/fr/methodologie');
  const image = await page.locator('meta[property="og:image"]').getAttribute('content');
  expect(image).toBeTruthy();

  const response = await request.get(new URL(image!).pathname + new URL(image!).search);
  expect(response.status()).toBe(200);
  expect(response.headers()['content-type']).toBe('image/png');
});

test('une adresse inconnue affiche la page 404 dans la langue de l\'URL', async ({ page }) => {
  const response = await page.goto('/en/does-not-exist');
  expect(response!.status()).toBe(404);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Page not found');
  await page.getByRole('main').getByRole('link', { name: 'Back to home' }).click();
  await expect(page).toHaveURL('/en');
});
