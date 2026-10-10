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

/** Remplit l'étape « Vous » et passe à la suivante. */
async function fillIdentity(page: Page): Promise<void> {
  await page.getByLabel('Nom complet').fill('Salma Bennani');
  await page.getByLabel('E-mail professionnel').fill('salma@atelier-atlas.ma');
  await page.getByLabel('Entreprise').fill('Atelier Atlas');
  await page.getByRole('button', { name: 'Continuer' }).click();
}

/** Remplit l'étape « Votre entreprise » et passe à la suivante. */
async function fillCompany(page: Page): Promise<void> {
  await page.getByLabel('Secteur d’activité').selectOption({ label: 'Ventes et activité commerciale' });
  await page.getByLabel('Taille de l’entreprise').selectOption('11-50');
  await page.getByRole('button', { name: 'Continuer' }).click();
}

test('une demande de diagnostic complète mène à la confirmation', async ({ page }) => {
  await openForm(page, '/fr/diagnostic');

  await fillIdentity(page);
  await expect(page).toHaveURL(/\?step=2$/);
  await expect(page.getByRole('heading', { name: 'Votre entreprise', level: 3 })).toBeFocused();

  await fillCompany(page);
  await expect(page).toHaveURL(/\?step=3$/);
  await page.getByLabel('Prévoir et anticiper').check();
  await page.getByLabel('Principaux défis').fill('Nos prévisions de ventes restent manuelles.');
  await page.getByLabel(/J’accepte/).check();
  await page.getByRole('button', { name: 'Envoyer la demande' }).click();

  await expect(page.getByRole('heading', { name: 'Votre demande est bien reçue' })).toBeFocused();
  await expect(page.locator('.phases li')).toHaveCount(4);
  // La saisie est effacée dès que l'envoi a réussi.
  expect(await page.evaluate(() => sessionStorage.getItem('diagnostic'))).toBeNull();
});

test('une étape incomplète affiche ses erreurs et place le focus sur le premier champ fautif', async ({ page }) => {
  await openForm(page, '/fr/diagnostic');
  await page.getByLabel('E-mail professionnel').fill('contact@atelier');
  await page.getByLabel('Téléphone').fill('0612345678');
  await page.getByRole('button', { name: 'Continuer' }).click();

  const name = page.getByLabel('Nom complet');
  await expect(name).toBeFocused();
  await expect(name).toHaveAccessibleDescription('Ce champ est obligatoire.');
  await expect(page.getByText('Indiquez une adresse e-mail complète')).toBeVisible();
  await expect(page.getByText('Indiquez le numéro au format international')).toBeVisible();
  await expect(page).not.toHaveURL(/step=2/);

  const results = await new AxeBuilder({ page }).include('#demande').analyze();
  expect(results.violations).toEqual([]);
});

test('la dernière étape exige un domaine, un texte et le consentement', async ({ page }) => {
  await openForm(page, '/fr/diagnostic');
  await fillIdentity(page);
  await fillCompany(page);
  await page.getByRole('button', { name: 'Envoyer la demande' }).click();

  await expect(page.getByText('Cochez au moins un domaine.')).toBeVisible();
  await expect(page.getByText('Votre accord est nécessaire pour envoyer la demande.')).toBeVisible();
  await expect(page.getByText('2000 caractères restants')).toBeVisible();

  const results = await new AxeBuilder({ page }).include('#demande').analyze();
  expect(results.violations).toEqual([]);
});

test('le bouton Retour du navigateur ramène à l\'étape précédente, saisie intacte', async ({ page }) => {
  await openForm(page, '/fr/diagnostic');
  await fillIdentity(page);
  await expect(page.getByRole('heading', { name: 'Votre entreprise', level: 3 })).toBeVisible();

  await page.goBack();
  await expect(page.getByRole('heading', { name: 'Vous', level: 3 })).toBeVisible();
  await expect(page.getByLabel('Nom complet')).toHaveValue('Salma Bennani');
});

test('un accès direct à une étape ramène à la première étape incomplète', async ({ page }) => {
  await openForm(page, '/fr/diagnostic?step=3');
  await expect(page.getByRole('heading', { name: 'Vous', level: 3 })).toBeVisible();
  await expect(page.getByLabel('Nom complet')).toBeVisible();
});

test('la saisie survit à un rechargement, sauf le consentement', async ({ page }) => {
  await openForm(page, '/fr/diagnostic');
  await fillIdentity(page);
  await fillCompany(page);
  await page.getByLabel('Principaux défis').fill('Nos prévisions restent manuelles.');
  await page.getByLabel(/J’accepte/).check();

  await page.reload();
  await page.waitForLoadState('networkidle');
  await expect(page.getByLabel('Principaux défis')).toHaveValue('Nos prévisions restent manuelles.');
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
