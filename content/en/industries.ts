/**
 * industries.ts — Contenu anglais de la page Secteurs.
 * Traduction du contenu français (phase 5). Les six intitulés sont ceux de
 * la section 06 de SOURCE.md, déjà en anglais ; les réserves gardent leur
 * niveau de certitude.
 */
import type { IndustriesContent } from '../types';

export const industries: IndustriesContent = {
  intro: {
    label: 'Our areas of work',
    title: 'Where your data can be put to use',
    paragraphs: [
      'We can work with companies from different sectors as long as their needs, data and infrastructure make it possible to study and implement a relevant solution.',
      'We are not limited to one particular industry.',
    ],
  },
  listIntro: 'Our work can cover in particular:',
  items: [
    {
      title: 'Operations & Manufacturing',
      text: 'Performance monitoring, process analysis, quality control and the study of predictive solutions.',
    },
    {
      title: 'Supply Chain & Logistics',
      text: 'Structuring of logistics data, inventory monitoring, flow analysis and the study of forecasts.',
    },
    {
      title: 'Sales & Business',
      text: 'Sales analysis, segmentation, monitoring of commercial indicators and demand forecasting.',
    },
    {
      title: 'Finance & Cost Management',
      text: 'Cost analysis, reporting, monitoring of financial indicators and the study of anomaly detection.',
    },
    { title: 'Quality & Inspection', text: 'Defect analysis, visual inspection and use of quality data.' },
    {
      title: 'Knowledge & Administration',
      text: 'Task automation, intelligent document search and internal assistants.',
    },
  ],
  condition: {
    label: 'Feasibility',
    text: 'These examples illustrate possible applications. The feasibility of each project is assessed according to the available data, the objectives and the specific constraints.',
  },
};
