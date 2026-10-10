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
  title: 'Six steps, from raw data to decisions',
  stations: [
    {
      id: '01',
      name: 'Connect',
      title: 'Organize and connect data',
      text: 'Bring the data from your systems together in a reliable base.',
    },
    {
      id: '02',
      name: 'Visualize',
      title: 'Make performance visible',
      text: 'Turn this data into indicators, dashboards and reports.',
    },
    {
      id: '03',
      name: 'Understand',
      title: 'Understand results',
      text: 'Analyze results and the factors that influence them.',
    },
    {
      id: '04',
      name: 'Predict',
      title: 'Anticipate certain events',
      text: 'Build predictive models when the data makes sufficiently reliable results possible.',
    },
    {
      id: '05',
      name: 'Automate',
      title: 'Simplify operations',
      text: 'Automate repetitive tasks, reports and alerts.',
    },
    {
      id: '06',
      name: 'Innovate',
      title: 'Develop new capabilities',
      text: 'Explore Machine Learning, computer vision and generative AI when their use is relevant.',
    },
  ],
  note: 'This is not a mandatory path. A company can start at any step if its data and needs allow it.',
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
