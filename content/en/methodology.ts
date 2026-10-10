/**
 * methodology.ts — Contenu anglais de la page Méthodologie.
 * Traduction du contenu français (phase 5). Les titres et les noms d'étape
 * déjà rédigés en anglais dans SOURCE.md (sections 04 et 05) sont repris
 * tels quels ; la phrase de non-garantie garde son niveau de certitude.
 */
import type { MethodologyContent } from '../types';
import { readiness } from './common';

export const methodology: MethodologyContent = {
  intro: {
    label: 'Our methodology',
    title: 'Start with the Problem, Not the Technology.',
    paragraphs: [
      'Every company has its own constraints, objectives and resources. We adapt our work to its context, in five steps.',
    ],
  },
  stepLabel: 'Step',
  steps: [
    {
      name: 'Discover',
      paragraphs: [
        'We talk with the teams to understand the business, the processes, the operational difficulties and the results sought.',
      ],
    },
    {
      name: 'Assess',
      paragraphs: [
        'We assess the existing systems, the availability of data, its quality and the technical and operational constraints.',
      ],
    },
    {
      name: 'Design',
      paragraphs: [
        'We define the appropriate approach, the success indicators, the resources required and a suitable roadmap.',
      ],
    },
    {
      name: 'Implement',
      paragraphs: [
        'We develop, integrate and test the chosen solutions.',
        'For complex or uncertain projects, we can start with a prototype or a proof of concept to assess feasibility before a full deployment.',
      ],
    },
    {
      name: 'Improve',
      paragraphs: ['We monitor results, identify the improvements needed and evolve the solutions as needs change.'],
    },
  ],
  outro:
    'This approach makes it possible to progress step by step, validate the important choices and keep investments under better control.',
  readiness,
  commitment: {
    label: 'Technical feasibility',
    title: 'Our Commitment',
    condition:
      'We do not guarantee in advance that a model will reach a given accuracy or that a technology will produce a given result. Performance must be evaluated on suitable data and against success criteria defined with the client.',
    conditionLabel: 'Feasibility',
    closing: 'Our role is to identify what is achievable, relevant and useful for your business.',
  },
};
