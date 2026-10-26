/**
 * common.ts — Contenu anglais commun à plusieurs pages.
 * Traduction du contenu français (phase 5). Les titres déjà rédigés en
 * anglais dans SOURCE.md sont repris tels quels ; les phrases de réserve
 * gardent leur niveau de certitude (règle E5).
 */
import type { AssessmentIntro, CtaContent, ReadinessContent, VisionContent } from '../types';

export const ctaBanner: CtaContent = {
  title: 'Start with a free assessment',
  paragraphs: [
    'We review your situation and your data, then give you a summary: findings, possible solutions and an initial feasibility assessment.',
  ],
  cta: 'Request a free assessment',
};

/** Maturité des données : sur la page Méthodologie. */
export const readiness: ReadinessContent = {
  label: 'Data readiness and feasibility',
  title: 'The Right Solution Starts with the Right Foundations',
  paragraphs: [
    'What Data Science and artificial intelligence can offer depends on the problem studied, the data available and the conditions in which the solution will have to operate.',
    'We assess these elements before recommending an advanced technology.',
  ],
  cases: [
    {
      stroke: 'solid',
      title: 'When Your Data Is Ready',
      text: 'When the data is sufficiently suited to the problem, we can study the development of advanced analyses, predictive models or artificial intelligence applications.',
    },
    {
      stroke: 'dashed',
      title: 'When Your Data Needs Improvement',
      text: 'When the data is scattered, incomplete or insufficient, we can propose a first phase of structuring, validation or improved collection.',
    },
    {
      stroke: 'short',
      title: 'When a Simpler Solution Is More Appropriate',
      text: 'Some problems can be solved more effectively with a dashboard, a statistical analysis or rule-based automation, without developing a complex model.',
    },
  ],
};

/** Le parcours en six stations de l'accueil : une phrase par station. */
export const vision: VisionContent = {
  label: 'The journey',
  title: 'From your raw data to better decisions.',
  paragraphs: ['Six capabilities to activate based on your data and priorities.'],
  stations: [
    {
      id: '01',
      name: 'Connect',
      title: 'Organize and connect data',
      text: 'A reliable single source instead of conflicting files.',
      figure: {
        input: 'Scattered files',
        process: 'Reconciliation',
        output: 'Common database',
      },
    },
    {
      id: '02',
      name: 'Visualize',
      title: 'Make performance visible',
      text: 'The right indicators, available before it is too late.',
      figure: {
        input: 'Raw rows',
        process: 'Aggregation',
        output: 'Dashboard',
      },
    },
    {
      id: '03',
      name: 'Understand',
      title: 'Understand results',
      text: 'See what drives results and where to act.',
      figure: {
        input: 'Results that vary',
        process: 'Comparison',
        output: 'Explanatory factor',
      },
    },
    {
      id: '04',
      name: 'Predict',
      title: 'Anticipate certain events',
      text: 'Forecast when the historical data is sufficiently reliable.',
      figure: {
        input: 'Observed history',
        process: 'Fitting',
        output: 'Predictive model',
      },
    },
    {
      id: '05',
      name: 'Automate',
      title: 'Simplify operations',
      text: 'Eliminate manual re-entries and speed up reports and alerts.',
      figure: {
        input: 'Manual re-entry',
        process: 'Chaining',
        output: 'Automated report',
      },
    },
    {
      id: '06',
      name: 'Innovate',
      title: 'Develop new capabilities',
      text: 'Test AI only where it creates a measurable gain.',
      figure: {
        input: 'Paths tested',
        process: 'Gain measured',
        output: 'Chosen application',
      },
    },
  ],
  note: 'Start where your need is most urgent.',
  flow: { from: 'Raw data', to: 'Decision' },
  solutionLink: 'See this solution',
  conclusion: {
    text: 'We identify the first link blocking your decisions.',
    cta: 'Find my starting point',
  },
};

/** Ce que la société refuse de promettre : sur l'accueil et sur la page À propos. */
export const refusals: string[] = [
  'No guaranteed result before we have seen the data.',
  'No AI where a dashboard is enough.',
  'No project started without usable historical data.',
];

/** Le diagnostic gratuit : introduction de la page Diagnostic. */
export const assessmentIntro: AssessmentIntro = {
  label: 'Free assessment',
  title: 'A first review, free and without commitment',
  paragraphs: [
    'You want to make better use of your data, but you do not know where to start?',
    'We offer a first free, no-commitment assessment to identify opportunities and initial avenues for improvement.',
  ],
  includesTitle: 'What Does the Assessment Include?',
  items: [
    {
      title: 'Data Infrastructure Assessment',
      text: 'Initial review of how data and existing systems are organized.',
    },
    {
      title: 'Data Quality Check',
      text: 'Targeted evaluation of data availability and quality based on an agreed sample, when possible.',
    },
    {
      title: 'Digital Maturity Assessment',
      text: 'Identification of the main needs in terms of digitalization and information organization.',
    },
    {
      title: 'AI Feasibility Assessment',
      text: 'Identification of potential applications of Data Science, Machine Learning, Computer Vision and artificial intelligence.',
    },
    {
      title: 'Business Opportunity Identification',
      text: 'Prioritization of opportunities according to their potential value, feasibility and the resources required.',
    },
  ],
};
