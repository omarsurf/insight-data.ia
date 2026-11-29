/**
 * schema.test.ts — Vérifie les schémas des formulaires et les règles du
 * questionnaire partagé par le navigateur et le serveur.
 */
import { describe, expect, it } from 'vitest';
import { assessmentSteps, otherLimit, type Answers } from './assessment';
import { assessmentSchema, contactSchema, fieldErrors, questionError } from './schema';

const commonAnswers = {
  sector: { selected: ['factory'], other: '' },
  tools: { selected: ['crm', 'sheets'], other: '' },
  collection: { selected: ['manual'], other: '' },
  analysis: { selected: ['status', 'variance'], other: '' },
  decisions: { selected: ['stock'], other: '' },
  automation: { selected: ['time'], other: '' },
} satisfies Answers;

const interests = { selected: ['forecast', 'agents', 'vision', 'foundation'], other: '' };
const agents = { selected: ['other'], other: 'Traiter les demandes de devis' };
const answers = {
  ...commonAnswers,
  interests,
  forecast: { selected: ['shortage'], other: '' },
  agents,
  vision: { selected: ['defects'], other: '' },
} satisfies Answers;

const validAssessment = {
  name: 'Salma Bennani',
  email: 'salma@gmail.com',
  phone: '',
  company: 'Atelier Atlas',
  answers,
  priorities: ['forecast', 'agents', 'vision'],
  message: 'Nos prévisions de ventes restent manuelles.',
  consent: true,
};

const validContact = { name: 'Salma Bennani', email: 'salma@gmail.com', message: 'Bonjour.', consent: true };

/** Erreurs du diagnostic après modification de quelques champs. */
const assessmentErrors = (changes: object) => fieldErrors(assessmentSchema, { ...validAssessment, ...changes });

describe('schéma du diagnostic', () => {
  it('accepte plusieurs intérêts avec trois sujets approfondis', () => {
    expect(assessmentErrors({})).toEqual({});
  });

  it('accepte de passer les questions facultatives', () => {
    expect(assessmentErrors({
      priorities: [],
      answers: commonAnswers,
    })).toEqual({});
  });

  it('accepte un téléphone au format international et nettoie les champs', () => {
    const parsed = assessmentSchema.parse({ ...validAssessment, name: '  Salma  ', phone: '+212 6 12 34 56 78' });
    expect(parsed.name).toBe('Salma');
  });

  it.each(['name', 'email', 'company', 'message'])('signale le champ obligatoire vide : %s', (field) => {
    expect(assessmentErrors({ [field]: '   ' })).toEqual({ [field]: 'required' });
  });

  it('signale une adresse e-mail incomplète', () => {
    expect(assessmentErrors({ email: 'contact@atelier' })).toEqual({ email: 'email' });
  });

  it.each(['0612345678', '+212', 'appelez-moi'])('signale un téléphone hors format international : %s', (phone) => {
    expect(assessmentErrors({ phone })).toEqual({ phone: 'phone' });
  });

  it('accepte un texte à la limite et signale le caractère de trop', () => {
    expect(assessmentErrors({ name: 'a'.repeat(100), message: 'a'.repeat(4000) })).toEqual({});
    expect(assessmentErrors({ name: 'a'.repeat(101), message: 'a'.repeat(4001) })).toEqual({ name: 'tooLong', message: 'tooLong' });
  });

  it('refuse un quatrième sujet, un sujet dupliqué ou un sujet non coché', () => {
    for (const priorities of [['forecast', 'agents', 'vision', 'foundation'], ['forecast', 'forecast'], ['analytics']]) {
      expect(assessmentErrors({ priorities })).toHaveProperty('priorities', 'choose');
    }
  });

  it('refuse une réponse obligatoire manquante et exige une précision pour Autre', () => {
    const missing = { ...answers, forecast: { selected: [], other: '' }, sector: { selected: ['other'], other: '' } };
    const result = assessmentSchema.safeParse({ ...validAssessment, answers: missing });
    expect(result.error?.issues.map((issue) => issue.path.join('.'))).toEqual([
      'answers.sector.other',
      'answers.forecast.selected',
    ]);
  });

  it('vérifie le nombre de choix et l’incompatibilité des réponses exclusives', () => {
    expect(questionError('sector', { selected: ['factory', 'agrifood'], other: '' })?.code).toBe('choose');
    expect(questionError('tools', { selected: ['unsure', 'crm'], other: '' })?.code).toBe('choose');
    expect(questionError('tools', { selected: ['fax'], other: '' })?.code).toBe('choose');
    expect(questionError('tools', { selected: ['other'], other: 'a'.repeat(otherLimit + 1) })?.code).toBe('tooLong');
  });

  it('exige le consentement', () => {
    expect(assessmentErrors({ consent: false })).toEqual({ consent: 'consent' });
  });
});

describe('écrans du questionnaire', () => {
  it('inclut uniquement les approfondissements sélectionnés', () => {
    expect(assessmentSteps(answers, ['forecast', 'agents'])).toEqual([
      'sector', 'tools', 'collection', 'analysis', 'decisions', 'automation', 'interests',
      'priorities', 'forecast', 'agents', 'outcome', 'identity', 'review',
    ]);
    expect(assessmentSteps({}, [])).not.toContain('priorities');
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
