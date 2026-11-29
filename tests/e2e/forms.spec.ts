/**
 * forms.spec.ts — Formulaires de diagnostic et de contact (PRD, section 8).
 * Le serveur de test tourne en mode d'essai : l'envoi réussit sans rien
 * transmettre. Vérifie l'envoi complet, la validation par étape, l'étape
 * dans l'URL, la conservation de la saisie, l'échec d'envoi, le repli sans
 * JavaScript et l'accessibilité des états du formulaire.
 */
import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

/** Ouvre une page et attend que le formulaire réponde aux actions. */
async function openForm(page: Page, url: string): Promise<void> {
  await page.goto(url);
  await page.waitForLoadState('networkidle');
}

/** Choisit une réponse par son libellé sur l'écran actuel. */
async function choose(page: Page, label: string): Promise<void> {
  await page.getByLabel(label, { exact: true }).check();
}

/** Termine les six questions communes et arrive aux sujets d'intérêt. */
async function fillCommonQuestions(page: Page): Promise<void> {
  for (const label of [
    'Ventes et activité commerciale',
    'Excel ou Google Sheets',
    'Nous réunissons les données à la main',
    'Où en est l’activité',
    'Prévoir les stocks ou la production',
    'Passer moins de temps à copier des fichiers',
  ]) {
    await choose(page, label);
    await page.getByRole('button', { name: 'Suivant' }).click();
  }
}

/** Saisit les coordonnées et ouvre l'écran de relecture. */
async function fillIdentity(page: Page): Promise<void> {
  await page.getByLabel('Nom complet').fill('Salma Bennani');
  await page.getByLabel('E-mail professionnel').fill('salma@atelier-atlas.ma');
  await page.getByLabel('Entreprise', { exact: true }).fill('Atelier Atlas');
  await page.getByRole('button', { name: 'Suivant' }).click();
}

/** Rejoint la relecture en passant les questions facultatives. */
async function openReview(page: Page): Promise<void> {
  await fillCommonQuestions(page);
  await page.getByRole('button', { name: 'Passer cette question' }).click();
  await page.getByRole('button', { name: 'Passer cette question' }).click();
  await fillIdentity(page);
}

test('une demande de diagnostic complète mène à la confirmation', async ({ page }) => {
  await openForm(page, '/fr/diagnostic');
  await fillCommonQuestions(page);
  const forecast = 'Anticiper avec notre historique';
  const agents = 'Déléguer des tâches à des agents IA';
  const vision = 'Accélérer nos contrôles visuels avec l’IA';
  const foundation = 'Regrouper et fiabiliser nos données';
  for (const label of [forecast, agents, vision, foundation]) await choose(page, label);
  await page.getByRole('button', { name: 'Suivant' }).click();

  await expect(page.getByRole('heading', { name: 'Par quoi aimeriez-vous commencer ?' })).toBeFocused();
  await choose(page, forecast);
  await choose(page, agents);
  await choose(page, vision);
  await expect(page.getByLabel(foundation)).toBeDisabled();
  await page.getByRole('button', { name: 'Suivant' }).click();

  await choose(page, 'Une rupture de stock');
  await page.getByRole('button', { name: 'Suivant' }).click();
  await choose(page, 'Autre');
  await page.getByLabel('Précisez votre réponse').fill('Traiter les demandes de devis');
  await page.getByRole('button', { name: 'Suivant' }).click();
  await choose(page, 'Repérer des défauts sur les produits');
  await page.getByRole('button', { name: 'Suivant' }).click();
  await expect(page.getByRole('heading', { name: 'À quoi verriez-vous que le projet vous aide vraiment ?' })).toBeFocused();
  await choose(page, 'Des décisions prises plus tôt');
  await page.getByRole('button', { name: 'Suivant' }).click();
  await fillIdentity(page);

  const message = page.getByLabel('Votre demande', { exact: true });
  for (const label of [forecast, agents, vision, foundation, 'Traiter les demandes de devis', 'Repérer des défauts sur les produits', 'Des décisions prises plus tôt']) {
    await expect(message).toHaveValue(new RegExp(label));
  }
  await message.fill('Nos prévisions de ventes restent manuelles.');
  await page.getByLabel(/J’accepte/).check();
  await page.getByRole('button', { name: 'Envoyer ma demande de diagnostic' }).click();

  await expect(page.getByRole('heading', { name: 'Votre demande est bien reçue' })).toBeFocused();
  await expect(page.locator('.phases li')).toHaveCount(4);
  expect(await page.evaluate(() => sessionStorage.getItem('diagnostic'))).toBeNull();
});

test('une question incomplète affiche son erreur et place le focus sur le premier choix à 320 px', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await openForm(page, '/fr/diagnostic');
  await page.getByRole('button', { name: 'Suivant' }).click();
  const first = page.getByRole('radio').first();
  await expect(first).toBeFocused();
  await expect(first).toHaveAccessibleDescription('Sélectionnez une réponse parmi les choix proposés.');
  await page.keyboard.press('ArrowDown');
  await expect(page.getByRole('radio').nth(1)).toBeChecked();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);

  await choose(page, 'Autre');
  await page.getByRole('button', { name: 'Suivant' }).click();
  const other = page.getByLabel('Précisez votre réponse');
  await expect(other).toBeFocused();
  await expect(other).toHaveAccessibleDescription('Ce champ est obligatoire.');

  const results = await new AxeBuilder({ page }).include('#demande').analyze();
  expect(results.violations).toEqual([]);
});

test('le texte et le consentement sont vérifiés à la relecture', async ({ page }) => {
  await openForm(page, '/fr/diagnostic');
  await openReview(page);
  const message = page.getByLabel('Votre demande', { exact: true });
  await expect(message).toHaveValue(/Nous réunissons les données à la main/);
  await message.fill('');
  await page.getByRole('button', { name: 'Envoyer ma demande de diagnostic' }).click();
  await expect(message).toBeFocused();
  await expect(message).toHaveAccessibleDescription(/Ce champ est obligatoire/);
  await expect(page.getByText('Votre accord est nécessaire pour envoyer la demande.')).toBeVisible();

  await page.getByRole('button', { name: 'Actualiser le texte à partir de mes réponses' }).click();
  await expect(message).toHaveValue(/Nous réunissons les données à la main/);
  const results = await new AxeBuilder({ page }).include('#demande').analyze();
  expect(results.violations).toEqual([]);
});

test('le bouton Retour du navigateur ramène à l\'étape précédente, saisie intacte', async ({ page }) => {
  await openForm(page, '/fr/diagnostic');
  await choose(page, 'Autre');
  await page.getByLabel('Précisez votre réponse').fill('Artisanat');
  await page.getByRole('button', { name: 'Suivant' }).click();
  await expect(page).toHaveURL(/\?step=2$/);
  await expect(page.getByRole('heading', { name: 'Où se trouvent les données qui font tourner votre activité ?' })).toBeFocused();

  await page.goBack();
  await expect(page.getByLabel('Précisez votre réponse')).toHaveValue('Artisanat');
});

test('un accès direct à une étape ramène à la première étape incomplète', async ({ page }) => {
  await openForm(page, '/fr/diagnostic?step=10');
  const start = page.getByRole('heading', { name: 'Dans quel secteur évolue votre entreprise ?' });
  await expect(start).toBeVisible();
  await expect(page).toHaveURL('/fr/diagnostic?step=1');
  await choose(page, 'Ventes et activité commerciale');
  await expect(start).toBeVisible();
});

test('un ancien brouillon conserve son texte libre à la relecture', async ({ page }) => {
  await page.addInitScript(() => {
    if (!sessionStorage.getItem('diagnostic')) {
      sessionStorage.setItem('diagnostic', JSON.stringify({
        name: 'Salma Bennani',
        email: 'salma@atelier-atlas.ma',
        company: 'Atelier Atlas',
        challenges: 'Nos prévisions restent manuelles.',
      }));
    }
  });
  await openForm(page, '/fr/diagnostic');
  await fillCommonQuestions(page);
  await page.getByRole('button', { name: 'Passer cette question' }).click();
  await page.getByRole('button', { name: 'Passer cette question' }).click();
  await expect(page.getByLabel('Nom complet')).toHaveValue('Salma Bennani');
  await page.getByRole('button', { name: 'Suivant' }).click();

  const message = page.getByLabel('Votre demande', { exact: true });
  await expect(message).toHaveValue('Nos prévisions restent manuelles.');
  await page.reload();
  await expect(page).toHaveURL('/fr/diagnostic?step=10');
  await expect(message).toHaveValue('Nos prévisions restent manuelles.');
});

test('la demande modifiée survit à un rechargement, sauf le consentement', async ({ page }) => {
  await openForm(page, '/fr/diagnostic');
  await openReview(page);
  const message = page.getByLabel('Votre demande', { exact: true });
  await message.fill('Nos prévisions restent manuelles.');
  await page.getByLabel(/J’accepte/).check();

  await page.reload();
  await page.waitForLoadState('networkidle');
  await expect(message).toHaveValue('Nos prévisions restent manuelles.');
  await expect(page.getByLabel(/J’accepte/)).not.toBeChecked();
});

test('un échec d\'envoi garde la saisie et affiche un message', async ({ page }) => {
  await openForm(page, '/fr/contact');
  await page.getByLabel('Nom').fill('Salma Bennani');
  await page.getByLabel('E-mail').fill('salma@atelier-atlas.ma');
  await page.getByLabel('Message').fill('Bonjour.');
  await page.getByLabel(/J’accepte/).check();

  // Coupe la requête d'envoi : le serveur est injoignable.
  await page.route('**/fr/contact', (route) => (route.request().method() === 'POST' ? route.abort() : route.continue()));
  await page.getByRole('button', { name: 'Envoyer le message' }).click();

  await expect(page.locator('.form-alert')).toContainText('L’envoi n’a pas abouti.');
  await expect(page.getByLabel('Message')).toHaveValue('Bonjour.');
});

test('un message de contact complet reçoit son accusé de réception', async ({ page }) => {
  await openForm(page, '/fr/contact');
  await page.getByRole('button', { name: 'Envoyer le message' }).click();
  await expect(page.getByLabel('Nom')).toBeFocused();

  await page.getByLabel('Nom').fill('Salma Bennani');
  await page.getByLabel('E-mail').fill('salma@atelier-atlas.ma');
  await page.getByLabel('Message').fill('Bonjour.');
  await page.getByLabel(/J’accepte/).check();
  await page.getByRole('button', { name: 'Envoyer le message' }).click();

  await expect(page.getByText('Votre message est bien reçu.')).toBeFocused();
});

test('sans JavaScript, un message remplace chaque formulaire', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();

  for (const url of ['/fr/diagnostic', '/fr/contact']) {
    await page.goto(url);
    await expect(page.getByText('Ce formulaire demande JavaScript.')).toBeVisible();
    await expect(page.locator('form')).toBeHidden();
  }
  await context.close();
});
