'use server';

/**
 * actions.ts — Envoi des formulaires de diagnostic et de contact.
 * Chaque action revalide la saisie avec le schéma du navigateur (règle F4),
 * écarte les envois automatisés, puis achemine la demande.
 */
import { hasLocale } from 'next-intl';
import { getFormsContent } from '@/content';
import { forms as internalText } from '@/content/fr/forms';
import { industries } from '@/content/fr/industries';
import { routing, type Locale } from '@/i18n/routing';
import { otherChoice } from './assessment';
import { answerText, assessmentAnswerText } from './assessment-text';
import { deliver } from './delivery';
import { assessmentSchema, contactSchema, type AssessmentRequest } from './schema';

/** « sent » : demande reçue ; « invalid » : saisie refusée ; « failed » : aucun canal n'a abouti. */
export type SubmitResult = 'sent' | 'invalid' | 'failed';

/** Vrai si le champ piège, invisible pour un visiteur, a été rempli. */
function isTrapped(input: unknown): boolean {
  return typeof input === 'object' && input !== null && 'website' in input && Boolean(input.website);
}

/** Langue du visiteur ; une valeur inconnue revient à la langue par défaut. */
function toLocale(input: unknown): Locale {
  return hasLocale(routing.locales, input) ? input : routing.defaultLocale;
}

/** Lignes communes à toute demande : date, langue et accord de contact. */
function proofRows(locale: Locale): [string, string][] {
  return [
    ['Date', new Date().toISOString()],
    ['Langue', locale],
    ['Accord pour répondre à la demande', 'oui'],
  ];
}

/** Réponses du diagnostic, avec les intitulés français, pour l'équipe. */
function assessmentRows(data: AssessmentRequest): [string, string][] {
  const text = internalText.assessment;
  const { fields, questions } = text;
  const sectors = Object.fromEntries(industries.items.map((item, index) => [String(index + 1), item.title]));
  const answers = assessmentAnswerText(data.answers, data.priorities, text, sectors);
  const isOtherSector = data.answers.sector?.selected.includes(otherChoice);

  // Les anciennes colonnes restent en place pour les lignes déjà reçues.
  return [
    [fields.name.label, data.name],
    [fields.email.label, data.email],
    [fields.phone.label, data.phone],
    [fields.company.label, data.company],
    ['', ''],
    [questions.sector.summary, isOtherSector ? text.other.option : answerText(data.answers.sector, sectors)],
    [text.other.label, isOtherSector ? (data.answers.sector?.other ?? '') : ''],
    ['', ''],
    [questions.tools.summary, answerText(data.answers.tools, questions.tools.options)],
    [questions.interests.summary, answerText(data.answers.interests, questions.interests.options)],
    [fields.message.label, `${data.message}\n\n${text.answersLabel}\n${answers}`],
  ];
}

/** Reçoit une demande de diagnostic. */
export async function submitAssessment(input: unknown, localeInput: unknown): Promise<SubmitResult> {
  // Champ piège rempli : la demande est ignorée, avec une confirmation apparente.
  if (isTrapped(input)) return 'sent';
  const parsed = assessmentSchema.safeParse(input);
  if (!parsed.success) return 'invalid';

  const locale = toLocale(localeInput);
  const received = await deliver({
    subject: 'Nouvelle demande de diagnostic',
    rows: [...proofRows(locale), ...assessmentRows(parsed.data)],
    visitorEmail: parsed.data.email,
    confirmation: (getFormsContent(locale) ?? internalText).assessment.email,
    useSheet: true,
  });
  return received ? 'sent' : 'failed';
}

/** Reçoit un message de contact. */
export async function submitContact(input: unknown, localeInput: unknown): Promise<SubmitResult> {
  if (isTrapped(input)) return 'sent';
  const parsed = contactSchema.safeParse(input);
  if (!parsed.success) return 'invalid';

  const locale = toLocale(localeInput);
  const { fields } = internalText.contact;
  const received = await deliver({
    subject: 'Nouveau message de contact',
    rows: [
      ...proofRows(locale),
      [fields.name.label, parsed.data.name],
      [fields.email.label, parsed.data.email],
      [fields.message.label, parsed.data.message],
    ],
    visitorEmail: parsed.data.email,
    confirmation: (getFormsContent(locale) ?? internalText).contact.email,
    useSheet: false,
  });
  return received ? 'sent' : 'failed';
}
