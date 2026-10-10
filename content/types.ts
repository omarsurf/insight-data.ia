/**
 * types.ts — Forme du contenu des pages, commune aux deux langues.
 * Chaque langue fournit un objet de ces types : une traduction incomplète
 * fait échouer la compilation (PRD, section 9.2).
 */
import type { FormErrorCode, SizeId, ToolId } from '@/lib/forms/schema';
import type { SolutionId } from '@/lib/solutions';

/** En-tête d'une section : étiquette mono, titre, paragraphes d'introduction. */
export interface SectionIntro {
  label: string;
  title: string;
  paragraphs?: string[];
}

export interface TitledText {
  title: string;
  text: string;
}

/** Accueil : problème du client, résultat, parcours, méthode, preuve, contact. */
export interface HomeContent {
  hero: {
    /** Le titre, découpé en lignes d'affichage : une phrase par ligne. */
    titleLines: string[];
    text: string;
    primaryCta: string;
    secondaryCta: string;
  };
  /** Le problème, dit avec les mots d'un directeur ; phrases types, pas des citations. */
  problem: SectionIntro & { quotes: string[]; closing: string };
  /** Ce que le client obtient : trois éléments observables. */
  outcomes: SectionIntro & { items: TitledText[] };
  vision: VisionContent;
  method: SectionIntro & {
    stepLabel: string;
    steps: { name: string; text: string }[];
    link: string;
  };
  proof: ProofContent;
  closing: CtaContent;
}

/** La preuve : ce que la société refuse de promettre, puis des situations types. */
export interface ProofContent extends SectionIntro {
  refusals: string[];
  /** Étiquette de chaque situation, qui la présente comme typique et non réelle. */
  caseLabel: string;
  cases: TitledText[];
}

/** Bandeau d'appel au diagnostic, commun à plusieurs pages. */
export interface CtaContent {
  title: string;
  paragraphs: string[];
  cta: string;
}

/** Une liste de capacités, avec son intitulé et, parfois, un titre et du texte autour. */
export interface CapabilityGroup {
  /** Titre de sous-section ; présent seulement sur la page du domaine 06. */
  title?: string;
  intro?: string[];
  label: string;
  items: string[];
  /** Paragraphes qui suivent la liste. */
  notes?: string[];
  /** Mise en garde de faisabilité, affichée en note conditionnelle. */
  condition?: string;
}

/** Contenu de la page d'un domaine de solutions. */
export interface SolutionContent {
  id: SolutionId;
  title: string;
  /** Question d'accroche. */
  hook: string;
  paragraphs: string[];
  capabilityGroups: CapabilityGroup[];
  example: string[];
  goal: string;
  /** Bloc sur l'approche de faisabilité ; page du domaine 04 seulement. */
  feasibility?: { title: string; intro: string[]; items: string[]; condition: string };
}

/** Contenu de la page Solutions et des six pages de domaine. */
export interface SolutionsContent {
  intro: SectionIntro;
  labels: {
    discover: string;
    example: string;
    feasibility: string;
    breadcrumb: string;
    previous: string;
    next: string;
  };
  items: SolutionContent[];
}

/** Maturité des données : trois situations, chacune avec son type de trait d'en-tête. */
export interface ReadinessContent extends SectionIntro {
  cases: (TitledText & { stroke: 'solid' | 'dashed' | 'short' })[];
}

/** Contenu de la page Méthodologie. */
export interface MethodologyContent {
  intro: SectionIntro;
  stepLabel: string;
  steps: { name: string; paragraphs: string[] }[];
  outro: string;
  readiness: ReadinessContent;
  commitment: {
    label: string;
    title: string;
    /** Phrase de non-garantie, affichée en note conditionnelle. */
    condition: string;
    conditionLabel: string;
    closing: string;
  };
}

/** La vision : le parcours en six stations et la mention qui l'accompagne. */
export interface VisionContent extends SectionIntro {
  stations: { id: SolutionId; name: string; title: string; text: string }[];
  note: string;
}

/** Contenu de la page Secteurs. */
export interface IndustriesContent {
  intro: SectionIntro;
  listIntro: string;
  items: TitledText[];
  /** Avertissement de faisabilité, affiché en note conditionnelle. */
  condition: { label: string; text: string };
}

/** Contenu de la page Collaboration. */
export interface CollaborationContent {
  intro: SectionIntro;
  items: TitledText[];
  outro: string[];
}

/** Contenu de la page À propos : constat, conviction, manière de travailler, fondateur. */
export interface AboutContent {
  label: string;
  title: string;
  /** Le constat de terrain à l'origine de la société. */
  observation: string;
  conviction: SectionIntro & { refusals: string[]; closing: string };
  practice: SectionIntro & { listIntro: string; items: string[]; assurances: TitledText[]; link: string };
  founder: SectionIntro;
}

/** Présentation du diagnostic : introduction et ses cinq volets. */
export interface AssessmentIntro extends SectionIntro {
  includesTitle: string;
  items: TitledText[];
}

/** Contenu de la page Diagnostic gratuit, hors formulaire. */
export interface AssessmentContent {
  intro: AssessmentIntro;
  receive: { title: string; intro: string; items: string[] };
  process: { title: string; steps: TitledText[] };
  /** Périmètre du diagnostic, affiché en note conditionnelle. */
  scope: { label: string; text: string };
  closing: string;
}

/** Contenu de la page Contact, hors coordonnées et formulaire. */
export interface ContactContent {
  label: string;
  title: string;
  paragraphs: string[];
}

/** Libellés d'un champ : son intitulé et, parfois, une aide affichée dessous. */
export interface FieldText {
  label: string;
  hint?: string;
}

/** E-mail de confirmation envoyé au visiteur ; il ne reprend aucune saisie. */
export interface ConfirmationEmail {
  subject: string;
  lines: string[];
}

/** Textes communs aux deux formulaires. */
export interface FormCommonContent {
  /** Mention qui suit le libellé d'un champ facultatif. */
  optional: string;
  /** Première option, vide, d'une liste déroulante. */
  choose: string;
  /** Suit le nombre de caractères restants d'un texte long. */
  remaining: string;
  consent: string;
  privacyLink: string;
  sending: string;
  /** Message d'échec d'envoi, suivi de l'adresse de contact. */
  failure: string;
  /** Message affiché à la place du formulaire sans JavaScript. */
  noScript: string;
  /** Un message par code d'erreur du schéma de validation. */
  errors: Record<FormErrorCode, string>;
}

/** Textes du formulaire de diagnostic et de son écran de confirmation. */
export interface AssessmentFormContent {
  /** Nom accessible de l'indicateur de progression. */
  progress: string;
  /** Noms des trois étapes de saisie. */
  steps: [string, string, string];
  fields: Record<
    'name' | 'email' | 'phone' | 'company' | 'role' | 'sector' | 'sectorOther' | 'size' | 'tools' | 'domains' | 'challenges',
    FieldText
  >;
  /** Option « Autre » de la liste des secteurs. */
  otherSector: string;
  sizes: Record<SizeId, string>;
  tools: Record<ToolId, string>;
  back: string;
  next: string;
  submit: string;
  confirmation: { title: string; text: string };
  email: ConfirmationEmail;
}

/** Textes du formulaire de contact et de son accusé de réception. */
export interface ContactFormContent {
  fields: Record<'name' | 'email' | 'message', FieldText>;
  submit: string;
  confirmation: string;
  email: ConfirmationEmail;
}

/** Textes des formulaires de diagnostic et de contact. */
export interface FormsContent {
  common: FormCommonContent;
  assessment: AssessmentFormContent;
  contact: ContactFormContent;
}
