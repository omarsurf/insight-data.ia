/**
 * about.ts — Contenu français de la page À propos.
 * Textes de la passe éditoriale validée par le fondateur : le constat, la
 * conviction, la manière de travailler et qui porte l'entreprise. La page
 * ne reprend ni l'accueil ni le catalogue des services. Les phrases de
 * réserve et la liste « Nous privilégions » viennent telles quelles de
 * SOURCE.md (sections 08 et 10).
 */
import type { AboutContent } from '../types';
import { refusals } from './common';

export const about: AboutContent = {
  label: 'À propos',
  title: 'Évaluer avant de promettre',
  observation:
    'Dans les usines, les machines, les ERP et les fichiers Excel accumulent des données chaque jour. La plupart ne servent jamais à décider. C’est ce constat qui est à l’origine de la société.',
  conviction: {
    label: 'Notre conviction',
    title: 'Un moyen, pas un objectif',
    paragraphs: [
      'La digitalisation et l’intelligence artificielle sont des moyens d’améliorer les performances, pas des objectifs en soi.',
    ],
    refusals,
    closing:
      'Nous ne recommandons pas une technologie simplement parce qu’elle existe. Nous l’étudions lorsqu’elle apporte une réponse pertinente et que les conditions de sa mise en œuvre sont réunies.',
  },
  practice: {
    label: 'Notre manière de travailler',
    title: 'Des solutions concrètes. Des progrès mesurables.',
    listIntro: 'Nous privilégions :',
    items: [
      'Des problématiques clairement définies.',
      'Des données évaluées avant leur exploitation avancée.',
      'Des objectifs de réussite convenus avec le client.',
      'Des investissements progressifs.',
      'Des résultats évalués selon des critères définis.',
      'Des solutions capables d’évoluer avec les besoins.',
    ],
    assurances: [
      {
        title: 'Sécurité et confidentialité',
        text: 'Nous prenons en compte la confidentialité, la gestion des accès et les exigences de sécurité dans la conception des projets.',
      },
      {
        title: 'Une infrastructure flexible',
        text: 'Nous étudions les architectures locales, cloud ou hybrides selon les besoins et les contraintes de chaque entreprise.',
      },
    ],
    link: 'Voir la méthodologie',
  },
  founder: {
    label: 'Qui porte l’entreprise',
    title: 'Un fondateur, ingénieur en IA et Machine Learning',
    paragraphs: [
      'Insight Data & AI est portée par son fondateur, établi au Maroc. Vous échangez directement avec la personne qui étudie vos données.',
    ],
  },
};
