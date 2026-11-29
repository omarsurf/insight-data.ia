/**
 * types.ts — Forme du contenu des pages, commune aux deux langues.
 * Chaque langue fournit un objet de ces types : une traduction incomplète
 * fait échouer la compilation (PRD, section 9.2).
 */
import type { choices, QuestionId } from '@/lib/forms/assessment';
import type { FormErrorCode } from '@/lib/forms/schema';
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

/** Une transformation : situation typique reliée à son résultat observable. */
export interface TransformationItem {
  /** Domaine de solution auquel la situation répond (étiquette au-dessus de la ligne). */
  tag: string;
  situation: string;
  outcome: string;
}

/** Section fusionnée « Situations → Résultats » : composition éditoriale. */
export interface ProblemOutcomesContent {
  label: string;
  title: string;
  intro: string;
  situationLabel: string;
  outcomeLabel: string;
  items: TransformationItem[];
  note: { label: string; text: string };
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
  /** Les six transformations, une par domaine : situation typique → résultat observable. */
  problemOutcomes: ProblemOutcomesContent;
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
  /** Note de faisabilité à placer après l’objectif. */
  condition?: string;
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

/** Textes communs à l'écran animé d'un domaine. */
export interface SceneBase {
  /** Description lue par les lecteurs d'écran, à la place du dessin. */
  description: string;
  /** Titre de la barre de l'écran. */
  title: string;
  /** Pastille d'état à côté du titre. */
  status: string;
}

/** 01 : sources, pipeline de collecte et base commune. Aucun chiffre (règle E4). */
export interface OrganizeScene extends SceneBase {
  sourcesTitle: string;
  sources: [string, string, string, string];
  pipelineTitle: string;
  steps: [string, string, string];
  warehouseTitle: string;
  history: string;
  quality: string;
  sync: string;
  synced: string;
}

/** 02 : tableau de bord, indicateurs, comparaison de périodes et alertes. Aucun chiffre (règle E4). */
export interface VisualizeScene extends SceneBase {
  filters: [string, string, string];
  kpis: [string, string, string, string];
  chartTitle: string;
  current: string;
  previous: string;
  alertsTitle: string;
  alerts: [string, string, string];
}

/** 03 : analyse statistique, A/B testing, facteurs et régression. */
export interface AnalyzeScene extends SceneBase {
  meta: string;
  abTitle: string;
  abBadge: string;
  abSubtitle: string;
  processA: string;
  processB: string;
  causal: string;
  factorsTitle: string;
  factorsSubtitle: string;
  factors: [[string, string], [string, string], [string, string]];
  modelTitle: string;
  modelBadge: string;
  modelSubtitle: string;
  axisY: string;
  axisX: string;
  trendTitle: string;
  trendLine: string;
  trendValue: string;
}

/** 04 : historique, prévision, zone d'incertitude, scénarios et anomalie. Aucun chiffre (règle E4). */
export interface PredictScene extends SceneBase {
  chartTitle: string;
  history: string;
  forecast: string;
  today: string;
  band: string;
  anomaly: string;
  scenariosTitle: string;
  scenarios: [string, string, string];
  trend: string;
  flow: [string, string, string];
}

/** 05 : workflow automatisé, applications reliées par API et journal des tâches. Aucun chiffre (règle E4). */
export interface AutomateScene extends SceneBase {
  workflowTitle: string;
  trigger: string;
  steps: [string, string, string, string];
  appsTitle: string;
  apps: [string, string, string, string];
  api: string;
  tasksTitle: string;
  tasks: [string, string, string, string];
  waiting: string;
  running: string;
  done: string;
  synced: string;
}

/** 06 : vision par ordinateur, recherche dans les documents, confiance et validation humaine. Aucun chiffre (règle E4). */
export interface InnovateScene extends SceneBase {
  visionTitle: string;
  part: string;
  defect: string;
  documentsTitle: string;
  question: string;
  answer: string;
  source: string;
  flow: [string, string, string, string];
  confidence: string;
  validate: string;
}

/** Les six écrans animés, un par domaine, reliés par l'identifiant du domaine. */
export interface ScenesContent {
  '01': OrganizeScene;
  '02': VisualizeScene;
  '03': AnalyzeScene;
  '04': PredictScene;
  '05': AutomateScene;
  '06': InnovateScene;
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

/**
 * Lecture de la figure d'une étape, en trois temps.
 * Libellés descriptifs seulement — ni chiffre, ni unité (règle E4). Le temps
 * central nomme une activité, jamais un gain promis (règle E2).
 */
export interface StationFigure {
  /** L'état de départ, tracé en gris à gauche. */
  input: string;
  /** Ce qui est fait sur ces données, au centre. */
  process: string;
  /** Le résultat obtenu, tracé en couleur de marque à droite. */
  output: string;
}

/** La vision : le parcours en six stations et la mention qui l'accompagne. */
export interface VisionContent extends SectionIntro {
  stations: { id: SolutionId; name: string; title: string; text: string; figure: StationFigure }[];
  note: string;
  /** Repère de progression affiché sous l'index des étapes. */
  flow: { from: string; to: string };
  /** Libellé du lien vers la page d'un domaine, dans le panneau actif. */
  solutionLink: string;
  /** Bande de conclusion : une phrase et son appel, en pied de parcours. */
  conclusion: { text: string; cta: string };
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
  lead: string;
  detailsLabel: string;
  receive: { title: string; intro: string; items: string[] };
  process: { title: string; steps: TitledText[] };
  /** Périmètre du diagnostic, affiché en note conditionnelle. */
  scope: { label: string; text: string };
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
  /** Suit le nombre de caractères restants d'un texte long. */
  remaining: string;
  consent: string;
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
  stages: [string, string, string];
  fields: Record<'name' | 'email' | 'phone' | 'company' | 'message', FieldText>;
  questions: {
    [Id in QuestionId]: {
      title: string;
      summary: string;
      options: Record<Id extends 'sector' ? never : (typeof choices)[Id][number], string>;
    };
  };
  other: FieldText & { option: string };
  priorities: { title: string; hint: string; skip: string };
  identity: string;
  review: string;
  opening: string;
  answersLabel: string;
  chooseSeveral: string;
  back: string;
  next: string;
  skip: string;
  submit: string;
  regenerate: string;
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
