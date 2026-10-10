/**
 * home.ts — Contenu anglais de la page d'accueil.
 * Traduction du contenu français (phase 5), dans les mêmes limites de
 * longueur. Les situations sont typiques, jamais des cas réels.
 */
import type { HomeContent } from '../types';
import { ctaBanner, refusals, vision } from './common';

export const home: HomeContent = {
  hero: {
    titleLines: ['Your company produces data.', 'Use it to decide.'],
    text: 'We connect your ERP, Excel files and business software to make your indicators reliable, automate your reports and assess what AI can bring.',
    primaryCta: 'Request a free assessment',
    secondaryCta: 'See the solutions',
  },

  problem: {
    label: 'Typical situations',
    title: 'What managing directors say',
    quotes: [
      '“I get my figures at the end of the month, when it is too late to act.”',
      '“Every department has its own Excel file, and no two give the same total.”',
      '“My yield is dropping and nobody can tell me why.”',
    ],
    closing:
      'We do not start by imposing a technology. We start by understanding how data can help the company run better.',
  },

  outcomes: {
    label: 'The result',
    title: 'What you get',
    items: [
      {
        title: 'Reliable indicators',
        text: 'Your sales, costs, inventory and yields in one dashboard that updates automatically.',
      },
      {
        title: 'Reports without re-entry',
        text: 'Recurring reports and alerts are produced from your systems.',
      },
      {
        title: 'A feasibility opinion',
        text: 'Before any advanced development, you know what your data allows and what it does not allow yet.',
      },
    ],
  },

  vision,

  method: {
    label: 'Our methodology',
    title: 'Start with the Problem, Not the Technology.',
    stepLabel: 'Step',
    steps: [
      { name: 'Discover', text: 'Understand the business, the difficulties and the results sought.' },
      { name: 'Assess', text: 'Review the systems, and the availability and quality of the data.' },
      { name: 'Design', text: 'Define the approach, the success indicators and the roadmap.' },
      { name: 'Implement', text: 'Develop, integrate and test the chosen solution.' },
      { name: 'Improve', text: 'Monitor results and evolve the solution.' },
    ],
    link: 'See the methodology',
  },

  proof: {
    label: 'Our limits',
    title: 'What we do not promise',
    refusals,
    caseLabel: 'Typical situation',
    cases: [
      {
        title: 'Two sources, one dashboard',
        text: 'A plant tracks its production in an ERP and its machine downtime in Excel files. We connect the two sources. The director consults a single dashboard, updated without re-entry.',
      },
      {
        title: 'Predict, but not right away',
        text: 'A director wants to predict breakdowns, but the downtime history is incomplete. We first propose to improve data collection, then to reassess the prediction when the data allows it.',
      },
    ],
  },

  closing: ctaBanner,
};
