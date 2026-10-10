/**
 * collaboration.ts — Contenu anglais de la page Collaboration.
 * Traduction du contenu français (phase 5). Trois intitulés viennent de la
 * section 07 de SOURCE.md, déjà en anglais.
 */
import type { CollaborationContent } from '../types';

export const collaboration: CollaborationContent = {
  intro: {
    label: 'Our engagement models',
    title: 'Four ways to work together',
    paragraphs: ['We can work on a specific project, support a gradual transformation or develop an integrated platform.'],
  },
  items: [
    {
      title: 'Data & AI Consulting',
      text: 'Assessment, feasibility studies, data analysis and support in defining priorities.',
    },
    {
      title: 'Development of a specific project',
      text: 'Design and development of a solution that addresses a defined problem.',
    },
    {
      title: 'Integrated Data & AI Platforms',
      text: 'Development of platforms combining data integration, dashboards, analyses, automation and artificial intelligence applications.',
    },
    {
      title: 'Continuous Support & Evolution',
      text: 'Maintenance, monitoring, improvement and evolution of the deployed solutions.',
    },
  ],
  outro: ['Engagements can take the form of a one-off project, several successive phases or a service subscription.'],
};
