/**
 * schema.test.ts — Vérifie les schémas des formulaires : cas valides, cas
 * limites et chaque code d'erreur (PRD, section 10).
 */
import { describe, expect, it } from 'vitest';
import { assessmentSchema, contactSchema, fieldErrors, firstIncompleteStep } from './schema';

const validAssessment = {
  name: 'Salma Bennani',
  email: 'salma@atelier-atlas.ma',
  phone: '',
  company: 'Atelier Atlas',
  role: '',
  sector: '2',
  sectorOther: '',
  size: '11-50',
  tools: [],
  domains: ['04'],
  challenges: 'Nos prévisions de ventes restent manuelles.',
  consent: true,
};

const validContact = { name: 'Salma Bennani', email: 'salma@gmail.com', message: 'Bonjour.', consent: true };

/** Erreurs du diagnostic après modification de quelques champs. */
const assessmentErrors = (changes: object) => fieldErrors(assessmentSchema, { ...validAssessment, ...changes });

describe('schéma du diagnostic', () => {
  it('accepte une demande où seuls les champs obligatoires sont remplis', () => {
    expect(assessmentErrors({})).toEqual({});
  });

  it('accepte une demande complète, avec téléphone international et outils', () => {
    expect(assessmentErrors({ phone: '+212 6 12 34 56 78', role: 'Directrice', tools: ['erp', 'bi'], sector: 'other', sectorOther: 'Artisanat' })).toEqual({});
  });

  it('retire les espaces autour des textes', () => {
    expect(assessmentSchema.parse({ ...validAssessment, name: '  Salma  ' }).name).toBe('Salma');
  });

  it('accepte une adresse e-mail personnelle', () => {
    expect(assessmentErrors({ email: 'salma@gmail.com' })).toEqual({});
  });

  it.each(['name', 'email', 'company', 'challenges'])('signale le champ obligatoire vide : %s', (field) => {
    expect(assessmentErrors({ [field]: '   ' })).toEqual({ [field]: 'required' });
  });

  it('signale une adresse e-mail incomplète', () => {
    expect(assessmentErrors({ email: 'contact@atelier' })).toEqual({ email: 'email' });
  });

  it.each(['0612345678', '+212', 'appelez-moi'])('signale un téléphone hors format international : %s', (phone) => {
    expect(assessmentErrors({ phone })).toEqual({ phone: 'phone' });
  });

  it('accepte un texte à la limite et signale le caractère de trop', () => {
    expect(assessmentErrors({ name: 'a'.repeat(100), challenges: 'a'.repeat(2000) })).toEqual({});
    expect(assessmentErrors({ name: 'a'.repeat(101), challenges: 'a'.repeat(2001) })).toEqual({ name: 'tooLong', challenges: 'tooLong' });
  });

  it('signale une liste sans choix ou avec une valeur inconnue', () => {
    expect(assessmentErrors({ sector: '', size: '5000' })).toEqual({ sector: 'choose', size: 'choose' });
    expect(assessmentErrors({ tools: ['fax'] })).toEqual({ tools: 'choose' });
  });

  it('demande au moins un domaine d\'intérêt', () => {
    expect(assessmentErrors({ domains: [] })).toEqual({ domains: 'chooseOne' });
  });

  it('exige le consentement', () => {
    expect(assessmentErrors({ consent: false })).toEqual({ consent: 'consent' });
  });
});

describe('schéma du contact', () => {
  it('accepte un message complet', () => {
    expect(fieldErrors(contactSchema, validContact)).toEqual({});
  });

  it('signale chaque champ manquant et le consentement', () => {
    expect(fieldErrors(contactSchema, { name: '', email: '', message: '', consent: false })).toEqual({
      name: 'required',
      email: 'required',
      message: 'required',
      consent: 'consent',
    });
  });

  it('signale un message trop long', () => {
    expect(fieldErrors(contactSchema, { ...validContact, message: 'a'.repeat(2001) })).toEqual({ message: 'tooLong' });
  });
});

describe('première étape de saisie incomplète', () => {
  it('vaut 1 pour une saisie vide', () => {
    expect(firstIncompleteStep({})).toBe(1);
  });

  it('vaut 2 quand seule l\'étape « Vous » est valide', () => {
    expect(firstIncompleteStep({ ...validAssessment, sector: '' })).toBe(2);
  });

  it('vaut 3 quand les deux premières étapes sont valides', () => {
    expect(firstIncompleteStep({ ...validAssessment, consent: false })).toBe(3);
    expect(firstIncompleteStep(validAssessment)).toBe(3);
  });
});
