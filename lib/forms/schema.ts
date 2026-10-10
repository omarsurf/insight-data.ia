/**
 * schema.ts — Schémas de validation des deux formulaires (PRD, section 8.1).
 * Le même schéma sert dans le navigateur, à chaque étape de saisie, et sur
 * le serveur à l'envoi (règle F4). Une erreur est un code, traduit en
 * message par le contenu de la page.
 */
import { z } from 'zod';

// Zod n'essaie pas de compiler ses schémas à la volée : la CSP du site interdit l'évaluation de code.
z.config({ jitless: true });

/** Codes d'erreur ; chaque langue fournit un message par code. */
export type FormErrorCode = 'required' | 'email' | 'phone' | 'tooLong' | 'choose' | 'chooseOne' | 'consent';

/** Les six secteurs de la page Secteurs, dans leur ordre, puis « Autre ». */
export const sectorIds = ['1', '2', '3', '4', '5', '6', 'other'] as const;
export const sizeIds = ['1-10', '11-50', '51-250', '250+'] as const;
export const toolIds = ['erp', 'excel', 'databases', 'business', 'bi', 'other'] as const;
export const domainIds = ['01', '02', '03', '04', '05', '06'] as const;

export type SectorId = (typeof sectorIds)[number];
export type SizeId = (typeof sizeIds)[number];
export type ToolId = (typeof toolIds)[number];

/** Longueur maximale du texte long des deux formulaires. */
export const longTextLimit = 2000;

/** Numéro au format international : « + », indicatif, puis chiffres et séparateurs. */
const internationalPhone = /^\+[1-9][0-9 ().-]{6,18}$/;

/** Texte facultatif, limité en longueur. */
const optionalText = (max: number) => z.string().trim().max(max, 'tooLong');
/** Texte obligatoire, limité en longueur. */
const requiredText = (max: number) => z.string().trim().min(1, 'required').max(max, 'tooLong');
const email = requiredText(254).pipe(z.email('email'));
const consent = z.literal(true, 'consent');

/** Étape de saisie 1 : « Vous ». */
const identitySchema = z.object({
  name: requiredText(100),
  email,
  phone: optionalText(20).refine((value) => value === '' || internationalPhone.test(value), 'phone'),
  company: requiredText(120),
  role: optionalText(100),
});

/** Étape de saisie 2 : « Votre entreprise ». */
const companySchema = z.object({
  sector: z.enum(sectorIds, 'choose'),
  sectorOther: optionalText(100),
  size: z.enum(sizeIds, 'choose'),
  tools: z.array(z.enum(toolIds)),
});

/** Étape de saisie 3 : « Vos besoins ». */
const needsSchema = z.object({
  domains: z.array(z.enum(domainIds)).min(1, 'chooseOne'),
  challenges: requiredText(longTextLimit),
  consent,
});

/** Les trois étapes de saisie du diagnostic, dans l'ordre. */
export const assessmentSteps = [identitySchema, companySchema, needsSchema] as const;

export const assessmentSchema = z.object({
  ...identitySchema.shape,
  ...companySchema.shape,
  ...needsSchema.shape,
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

/**
 * Numéro (1 à 3) de la première étape de saisie du diagnostic encore
 * incomplète ; 3 si les deux premières sont valides.
 */
export function firstIncompleteStep(values: unknown): number {
  const index = assessmentSteps.findIndex((step) => !step.safeParse(values).success);
  return index === -1 ? assessmentSteps.length : index + 1;
}
