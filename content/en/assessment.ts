/**
 * assessment.ts — Contenu anglais de la page Diagnostic gratuit.
 * Traduction du contenu français (phase 5). Les titres de la section 09 de
 * SOURCE.md, déjà en anglais, sont repris tels quels.
 */
import type { AssessmentContent } from '../types';
import { assessmentIntro } from './common';

export const assessment: AssessmentContent = {
  intro: assessmentIntro,
  lead: 'Tell us about your business so we can prepare for an initial conversation about your data, with no obligation.',
  detailsLabel: 'What happens after I submit my request?',
  receive: {
    title: 'What Will You Receive?',
    intro: 'At the end of the initial assessment, the company receives a summary including:',
    items: [
      'The main findings.',
      'The difficulties identified.',
      'The opportunities for improvement.',
      'The possible solutions.',
      'An initial feasibility assessment.',
      'Any additional data or resources that may be needed.',
      'A proposed roadmap.',
    ],
  },
  process: {
    title: 'How Does It Work?',
    steps: [
      {
        title: 'Tell Us About Your Business',
        text: 'Describe your business, your tools and the main challenges you want to solve.',
      },
      { title: 'Identify Your Priorities', text: 'We study the opportunities that match your needs.' },
      {
        title: 'Assess Initial Feasibility',
        text: 'We examine the initial conditions for implementation based on the information available.',
      },
      {
        title: 'Receive Your Initial Roadmap',
        text: 'You receive a summary of the possible solutions and the recommended next steps.',
      },
    ],
  },
  scope: {
    label: 'Scope',
    text: 'The free assessment covers an initial scope defined jointly. In-depth analyses, complex integrations, prototypes and developments are covered by a separate engagement.',
  },
};
