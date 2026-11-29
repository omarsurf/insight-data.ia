/**
 * delivery.ts — Acheminement d'une demande (PRD, section 8.4).
 * Deux canaux indépendants : l'e-mail interne (Resend) et, pour le
 * diagnostic, le tableur de secours (Google Sheets). Puis l'e-mail de
 * confirmation au visiteur. Code serveur uniquement : les clés viennent des
 * variables d'environnement, et aucune saisie n'est écrite dans les journaux.
 */
import { createSign } from 'node:crypto';
import { Resend } from 'resend';
import type { ConfirmationEmail } from '@/content/types';
import { contactEmail } from '@/lib/contact';

/**
 * Mode d'essai : les canaux réussissent sans rien envoyer. Sert aux tests
 * de bout en bout ; sans effet en production sur Vercel.
 */
export const isDryRun = process.env.FORMS_DRY_RUN === '1' && process.env.VERCEL_ENV !== 'production';

/** Délai maximal d'un appel sortant : un service muet ne retient pas la demande. */
const callTimeoutMs = 10_000;

interface Mail {
  to: string | undefined;
  subject: string;
  text: string;
  replyTo?: string;
}

/** Envoie un e-mail en texte brut : aucune saisie n'est interprétée comme du HTML. */
async function sendMail({ to, ...mail }: Mail): Promise<void> {
  if (isDryRun) return;
  const { RESEND_API_KEY: apiKey, FORMS_FROM_EMAIL: from } = process.env;
  if (!apiKey || !from || !to) throw new Error('configuration absente');

  const { error } = await new Resend(apiKey).emails.send({ from, to, ...mail });
  if (error) throw new Error(error.name);
}

/** Obtient un jeton d'accès Google à partir du compte de service. */
async function googleAccessToken(clientEmail: string, privateKey: string): Promise<string> {
  const now = Math.floor(Date.now() / 1000);
  const encode = (value: object) => Buffer.from(JSON.stringify(value)).toString('base64url');
  const unsigned = [
    encode({ alg: 'RS256', typ: 'JWT' }),
    encode({
      iss: clientEmail,
      scope: 'https://www.googleapis.com/auth/spreadsheets',
      aud: 'https://oauth2.googleapis.com/token',
      iat: now,
      exp: now + 600,
    }),
  ].join('.');
  const signature = createSign('RSA-SHA256').update(unsigned).sign(privateKey, 'base64url');

  const response = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion: `${unsigned}.${signature}`,
    }),
    signal: AbortSignal.timeout(callTimeoutMs),
  });
  if (!response.ok) throw new Error(`jeton Google refusé (${response.status})`);
  return ((await response.json()) as { access_token: string }).access_token;
}

/**
 * Neutralise une valeur avant l'écriture dans le tableur. « valueInputOption
 * RAW » empêche déjà Google Sheets d'évaluer une formule, mais pas un
 * tableur de bureau qui ouvrirait un export CSV de la feuille : l'apostrophe
 * initiale y force la lecture en texte. Visible sur les numéros de
 * téléphone, qui commencent par « + ».
 */
export function safeCell(value: string): string {
  return /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
}

/** Ajoute une ligne au tableur de secours. */
async function appendRow(cells: string[]): Promise<void> {
  if (isDryRun) return;
  const { GOOGLE_SHEETS_ID: sheetId, GOOGLE_SERVICE_ACCOUNT_EMAIL: clientEmail, GOOGLE_SERVICE_ACCOUNT_KEY: key } = process.env;
  if (!sheetId || !clientEmail || !key) throw new Error('configuration absente');

  // La clé tient sur une ligne dans la variable d'environnement.
  const token = await googleAccessToken(clientEmail, key.replace(/\\n/g, '\n'));
  // RAW : une saisie qui commence par « = » reste du texte, jamais une formule.
  const response = await fetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${sheetId}/values/A1:append?valueInputOption=RAW&insertDataOption=INSERT_ROWS`,
    {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ values: [cells.map(safeCell)] }),
      signal: AbortSignal.timeout(callTimeoutMs),
    },
  );
  if (!response.ok) throw new Error(`écriture refusée (${response.status})`);
}

/**
 * Tente un canal. Un échec est journalisé avec le nom du canal et le type
 * d'erreur, jamais avec la saisie.
 * @returns Vrai si le canal a réussi.
 */
async function attempt(channel: string, task: () => Promise<void>): Promise<boolean> {
  try {
    await task();
    return true;
  } catch (error) {
    console.error(`Formulaire : échec du canal « ${channel} » (${error instanceof Error ? error.message : 'erreur inconnue'})`);
    return false;
  }
}

export interface Delivery {
  /** Objet de l'e-mail interne ; ne contient aucune saisie. */
  subject: string;
  /** Les réponses, dans l'ordre des colonnes du tableur : intitulé et valeur. */
  rows: [label: string, value: string][];
  visitorEmail: string;
  confirmation: ConfirmationEmail;
  /** Vrai pour le diagnostic ; le contact n'écrit pas dans le tableur. */
  useSheet: boolean;
}

/**
 * Achemine une demande validée.
 * @returns Vrai si au moins un canal l'a reçue.
 */
export async function deliver({ subject, rows, visitorEmail, confirmation, useSheet }: Delivery): Promise<boolean> {
  const to = contactEmail;
  const text = rows.filter(([label]) => label !== '').map(([label, value]) => `${label} : ${value}`).join('\n');
  const emailed = await attempt('e-mail interne', () => sendMail({ to, subject, text, replyTo: visitorEmail }));
  let received = emailed;

  if (useSheet) {
    // La dernière colonne signale au tableur un échec de l'e-mail interne.
    const saved = await attempt('tableur', () => appendRow([...rows.map(([, value]) => value), emailed ? 'envoyé' : 'échec']));
    if (emailed && !saved) {
      await attempt('signalement', () =>
        sendMail({ to, subject: `Tableur en échec — ${subject}`, text: 'La demande reçue à l’instant par e-mail n’a pas pu être inscrite dans le tableur de secours.' }),
      );
    }
    received ||= saved;
  }

  // L'échec de la confirmation n'empêche pas la confirmation à l'écran.
  if (received) {
    await attempt('confirmation', () => sendMail({ to: visitorEmail, subject: confirmation.subject, text: confirmation.lines.join('\n\n') }));
  }
  return received;
}
