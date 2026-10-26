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

  problemOutcomes: {
    label: 'Situations → Outcomes',
    title: 'Your operational challenges. Our concrete solutions.',
    intro: 'Six common situations. Six ways to turn your data into performance levers.',
    situationLabel: 'Current situation',
    outcomeLabel: 'What changes',
    items: [
      {
        tag: 'Data Infrastructure',
        situation: '“Our data is scattered across the ERP, Excel and several software tools. Nothing is truly connected.”',
        outcome: 'Your data is centralized in a reliable infrastructure that is easy to access and keep up to date.',
      },
      {
        tag: 'Data Analytics & Business Intelligence',
        situation: '“We have plenty of figures, but we lack visibility on our performance.”',
        outcome: 'Interactive dashboards to track your activities, spot trends and make better decisions.',
      },
      {
        tag: 'Statistical & Causal Inference',
        situation: '“Our results change, but we do not know why, or whether our decisions really have an impact.”',
        outcome: 'Analyses to measure the impact of your decisions and understand your results, when the data allows it.',
      },
      {
        tag: 'Machine Learning & Prediction',
        situation: '“We have sales, production and inventory histories, but we struggle to anticipate needs and risks.”',
        outcome: 'Forecasts to anticipate demand and plan better, depending on the quality of the data available.',
      },
      {
        tag: 'Automation & AI Agents',
        situation: '“Our teams lose hours entering data, preparing reports and doing the same tasks every week.”',
        outcome: 'Tasks and reports automated by AI agents, to simplify the work of your teams.',
      },
      {
        tag: 'Generative AI & Intelligent Solutions',
        situation: '“We accumulate documents, procedures and information, but finding the right answer takes too long.”',
        outcome: 'AI assistants to quickly find the right information in your documents, according to authorized access.',
      },
    ],
    note: {
      label: 'Our rule',
      text: 'Before any advanced development, you will know what is feasible now, what requires better data and what is not worth building.',
    },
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
