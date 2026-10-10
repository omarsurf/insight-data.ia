/**
 * values.ts — État de saisie des deux formulaires dans le navigateur.
 * Plus large que la demande validée : une liste peut être encore vide, et
 * le champ piège « website » accompagne la saisie jusqu'au serveur.
 */
import type { FieldErrors, FieldValues, Resolver } from 'react-hook-form';
import type { z } from 'zod';
import { fieldErrors } from './schema';

export interface AssessmentValues {
  name: string;
  email: string;
  phone: string;
  company: string;
  role: string;
  sector: string;
  sectorOther: string;
  size: string;
  tools: string[];
  domains: string[];
  challenges: string;
  consent: boolean;
  website: string;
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
  role: '',
  sector: '',
  sectorOther: '',
  size: '',
  tools: [],
  domains: [],
  challenges: '',
  consent: false,
  website: '',
};

export const emptyContact: ContactValues = { name: '', email: '', message: '', consent: false, website: '' };

/** Champs de chaque étape de saisie du diagnostic, dans l'ordre d'affichage. */
export const assessmentStepFields: (keyof AssessmentValues)[][] = [
  ['name', 'email', 'phone', 'company', 'role'],
  ['sector', 'sectorOther', 'size', 'tools'],
  ['domains', 'challenges', 'consent'],
];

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
