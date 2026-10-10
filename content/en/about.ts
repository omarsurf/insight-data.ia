/**
 * about.ts — Contenu anglais de la page À propos.
 * Traduction du contenu français (phase 5) : le constat, la conviction, la
 * manière de travailler et qui porte l'entreprise. Les titres déjà rédigés
 * en anglais dans SOURCE.md (sections 08 et 10) sont repris tels quels.
 */
import type { AboutContent } from '../types';
import { refusals } from './common';

export const about: AboutContent = {
  label: 'About',
  title: 'Assess before promising',
  observation:
    'In factories, machines, ERPs and Excel files accumulate data every day. Most of it is never used to make decisions. This observation is what led to the creation of the company.',
  conviction: {
    label: 'Our conviction',
    title: 'A means, not an end',
    paragraphs: ['Digitalization and artificial intelligence are means of improving performance, not ends in themselves.'],
    refusals,
    closing:
      'We do not recommend a technology simply because it exists. We study it when it provides a relevant answer and the conditions for its implementation are met.',
  },
  practice: {
    label: 'How we work',
    title: 'Practical Solutions. Measurable Progress.',
    listIntro: 'We favor:',
    items: [
      'Clearly defined problems.',
      'Data assessed before any advanced use.',
      'Success objectives agreed with the client.',
      'Progressive investments.',
      'Results evaluated against defined criteria.',
      'Solutions able to evolve with needs.',
    ],
    assurances: [
      {
        title: 'Security & Confidentiality',
        text: 'We take confidentiality, access management and security requirements into account when designing projects.',
      },
      {
        title: 'Flexible Infrastructure',
        text: 'We study on-premise, cloud or hybrid architectures according to the needs and constraints of each company.',
      },
    ],
    link: 'See the methodology',
  },
  founder: {
    label: 'Who runs the company',
    title: 'A founder, AI and Machine Learning engineer',
    paragraphs: [
      'Insight Data & AI is run by its founder, based in Morocco. You speak directly with the person who studies your data.',
    ],
  },
};
