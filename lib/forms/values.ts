/**
 * values.ts — État de saisie des deux formulaires dans le navigateur.
 * Plus large que la demande validée : une liste peut être encore vide, et
 * le champ piège « website » accompagne la saisie jusqu'au serveur.
 */
import type { FieldErrors, FieldValues, Resolver } from 'react-hook-form';
import type { z } from 'zod';
import type { Answers, Topic } from './assessment';
import { fieldErrors } from './schema';

export interface AssessmentValues {
  name: string;
  email: string;
  phone: string;
  company: string;
  answers: Answers;
  priorities: Topic[];
  /** Null tant que le visiteur conserve le texte calculé à partir de ses réponses. */
  message: string | null;
  consent: boolean;
  website: string;
}

/** Récupère le texte libre des brouillons antérieurs au questionnaire guidé. */
export function migrateAssessmentDraft(saved: Record<string, unknown>): Record<string, unknown> {
  const { challenges, ...draft } = saved;
  if (!('message' in draft) && typeof challenges === 'string' && challenges.trim()) draft.message = challenges;
  return draft;
}

export interface ContactValues {
  name: string;
  email: string;
  message: string;
  consent: boolean;
  website: string;
}

export const emptyAssessment: AssessmentValues = {
  name: '',
  email: '',
  phone: '',
  company: '',
  answers: {},
  priorities: [],
  message: null,
  consent: false,
  website: '',
};

export const emptyContact: ContactValues = { name: '', email: '', message: '', consent: false, website: '' };

/** Champs de l'écran des coordonnées, dans l'ordre d'affichage. */
export const assessmentIdentityFields = ['name', 'company', 'email', 'phone'] as const;

/**
 * Branche un schéma sur React Hook Form : chaque champ en erreur reçoit
 * pour message son code d'erreur.
 */
export function codeResolver<T extends FieldValues>(schema: z.ZodType): Resolver<T> {
  return async (values) => {
    const codes = Object.entries(fieldErrors(schema, values));
    if (codes.length === 0) return { values, errors: {} };

    const errors = Object.fromEntries(codes.map(([field, code]) => [field, { type: 'validation', message: code }]));
    return { values: {}, errors: errors as FieldErrors<T> };
  };
}
