/**
 * schema.ts — Schémas de validation des deux formulaires (PRD, section 8.1).
 * Le même schéma sert dans le navigateur, à chaque étape de saisie, et sur
 * le serveur à l'envoi (règle F4). Une erreur est un code, traduit en
 * message par le contenu de la page.
 */
import { z } from 'zod';
import {
  allowsMultiple, assessmentMessageLimit, assessmentSteps, choices, exclusiveChoice, otherChoice,
  otherLimit, priorityLimit, questionIds, requiresAnswer, topics, type Answer, type QuestionId,
} from './assessment';

// Zod n'essaie pas de compiler ses schémas à la volée : la CSP du site interdit l'évaluation de code.
z.config({ jitless: true });

/** Codes d'erreur ; chaque langue fournit un message par code. */
export type FormErrorCode = 'required' | 'email' | 'phone' | 'tooLong' | 'choose' | 'consent';

/** Longueur maximale du message de contact. */
export const longTextLimit = 2000;

/** Numéro au format international : « + », indicatif, puis chiffres et séparateurs. */
const internationalPhone = /^\+[1-9][0-9 ().-]{6,18}$/;

/** Texte facultatif, limité en longueur. */
const optionalText = (max: number) => z.string().trim().max(max, 'tooLong');
/** Texte obligatoire, limité en longueur. */
const requiredText = (max: number) => z.string().trim().min(1, 'required').max(max, 'tooLong');
const email = requiredText(254).pipe(z.email('email'));
const consent = z.literal(true, 'consent');

export const assessmentIdentitySchema = z.object({
  name: requiredText(100),
  email,
  phone: optionalText(20).refine((value) => value === '' || internationalPhone.test(value), 'phone'),
  company: requiredText(120),
});

/** Une réponse guidée, dont les choix autorisés dépendent de la question. */
const answerSchema = z.object({
  selected: z.array(z.string().max(32, 'choose')).max(topics.length + 1, 'choose'),
  other: optionalText(otherLimit),
});

export const prioritiesSchema = z.array(z.enum(topics, 'choose')).max(priorityLimit, 'choose');

/** Vérifie un écran de choix et indique précisément le contrôle à corriger. */
export function questionError(id: QuestionId, answer?: Answer) {
  const selected = answer?.selected ?? [];
  const available: readonly string[] = choices[id];
  const exclusive = exclusiveChoice(id);
  if (
    (requiresAnswer(id) && selected.length === 0) ||
    (!allowsMultiple(id) && selected.length > 1) ||
    new Set(selected).size !== selected.length ||
    selected.some((choice) => choice !== otherChoice && !available.includes(choice)) ||
    (exclusive && selected.includes(exclusive) && selected.length > 1)
  ) return { field: 'selected', code: 'choose' } as const;

  if (selected.includes(otherChoice)) {
    if (!answer?.other.trim()) return { field: 'other', code: 'required' } as const;
    if (answer.other.trim().length > otherLimit) return { field: 'other', code: 'tooLong' } as const;
  }
}

const assessmentMessage = requiredText(assessmentMessageLimit);

/** Champs natifs validés par React Hook Form. Le texte automatique est validé à l'envoi. */
export const assessmentDraftSchema = assessmentIdentitySchema.extend({
  message: assessmentMessage.nullable(),
  consent,
});

/** Valide les coordonnées, les réponses actives et le texte relu avant tout envoi. */
export const assessmentSchema = assessmentDraftSchema.extend({
  answers: z.partialRecord(z.enum(questionIds), answerSchema),
  priorities: prioritiesSchema,
  message: assessmentMessage,
}).superRefine(({ answers, priorities }, context) => {
  if (
    new Set(priorities).size !== priorities.length ||
    priorities.some((topic) => !answers.interests?.selected.includes(topic))
  ) context.addIssue({ code: 'custom', path: ['priorities'], message: 'choose' });

  for (const step of assessmentSteps(answers, priorities)) {
    if (step === 'priorities' || step === 'identity' || step === 'review') continue;
    const error = questionError(step, answers[step]);
    if (error) context.addIssue({ code: 'custom', path: ['answers', step, error.field], message: error.code });
  }
});

export const contactSchema = z.object({
  name: requiredText(100),
  email,
  message: requiredText(longTextLimit),
  consent,
});

/** Demande de diagnostic validée. */
export type AssessmentRequest = z.infer<typeof assessmentSchema>;
/** Message de contact validé. */
export type ContactRequest = z.infer<typeof contactSchema>;

/**
 * Valide une saisie et donne le code de la première erreur de chaque champ.
 * @returns Un objet vide si la saisie est valide.
 */
export function fieldErrors(schema: z.ZodType, values: unknown): Record<string, FormErrorCode> {
  const result = schema.safeParse(values);
  const errors: Record<string, FormErrorCode> = {};
  if (result.success) return errors;

  for (const issue of result.error.issues) {
    const field = String(issue.path[0]);
    // Une case invalide dans une liste de cases relève de l'erreur de la liste.
    errors[field] ??= issue.path.length > 1 ? 'choose' : (issue.message as FormErrorCode);
  }
  return errors;
}
