/**
 * home.ts — Contenu français de la page d'accueil.
 * Textes de la passe éditoriale validée par le fondateur : problème du
 * client, résultat, parcours, méthode, preuve, contact. Limites du PRD
 * (section 4) : titre du hero de 6 à 9 mots, une phrase de 20 à 25 mots,
 * une phrase par carte. Les situations sont typiques, jamais des cas réels.
 */
import type { HomeContent } from '../types';
import { ctaBanner, refusals, vision } from './common';

export const home: HomeContent = {
  hero: {
    titleLines: ['Votre entreprise produit des données.', 'Utilisez-les pour décider.'],
    text: 'Nous connectons votre ERP, vos fichiers Excel et vos outils métier pour fiabiliser vos indicateurs, automatiser vos rapports et évaluer ce que l’IA peut apporter.',
    primaryCta: 'Demander un diagnostic gratuit',
    secondaryCta: 'Voir les solutions',
  },

  problemOutcomes: {
    label: 'Situations → Résultats',
    title: 'Vos défis opérationnels. Nos solutions concrètes.',
    intro: 'Six situations fréquentes. Six façons de transformer vos données en leviers de performance.',
    situationLabel: 'Situation actuelle',
    outcomeLabel: 'Ce qui change',
    items: [
      {
        tag: 'Infrastructure de données',
        situation: '« Nos données sont dispersées entre l’ERP, Excel et plusieurs logiciels. Rien n’est vraiment connecté. »',
        outcome: 'Vos données sont centralisées dans une infrastructure fiable, simple d’accès et facile à mettre à jour.',
      },
      {
        tag: 'Analyse de données et Business Intelligence',
        situation: '« Nous avons beaucoup de chiffres, mais nous manquons de visibilité sur nos performances. »',
        outcome: 'Des tableaux de bord interactifs pour suivre vos activités, repérer les tendances et mieux décider.',
      },
      {
        tag: 'Inférence statistique et causale',
        situation: '« Nos résultats changent, mais nous ne savons pas pourquoi ni si nos décisions ont réellement un impact. »',
        outcome: 'Des analyses pour mesurer l’impact de vos décisions et comprendre vos résultats, lorsque les données le permettent.',
      },
      {
        tag: 'Machine Learning et prédiction',
        situation: '« Nous avons des historiques de ventes, de production et de stocks, mais nous avons du mal à anticiper les besoins et les risques. »',
        outcome: 'Des prévisions pour anticiper la demande et mieux planifier, selon la qualité des données disponibles.',
      },
      {
        tag: 'Automatisation et agents IA',
        situation: '« Nos équipes perdent des heures à saisir des données, préparer des rapports et effectuer les mêmes tâches chaque semaine. »',
        outcome: 'Des tâches et des rapports automatisés par des agents IA, pour simplifier le travail de vos équipes.',
      },
      {
        tag: 'IA générative et solutions intelligentes',
        situation: '« Nous accumulons des documents, des procédures et des informations, mais retrouver la bonne réponse prend trop de temps. »',
        outcome: 'Des assistants IA pour retrouver rapidement la bonne information dans vos documents, selon les accès autorisés.',
      },
    ],
    note: {
      label: 'Notre règle',
      text: 'Avant tout développement avancé, vous saurez ce qui est faisable maintenant, ce qui exige de meilleures données et ce qui ne mérite pas d’être développé.',
    },
  },

  vision,

  method: {
    label: 'Notre méthodologie',
    title: 'Partir du problème, pas de la technologie.',
    stepLabel: 'Étape',
    steps: [
      { name: 'Découvrir', text: 'Comprendre l’activité, les difficultés et les résultats recherchés.' },
      { name: 'Évaluer', text: 'Examiner les systèmes, la disponibilité et la qualité des données.' },
      { name: 'Concevoir', text: 'Définir l’approche, les indicateurs de réussite et la feuille de route.' },
      { name: 'Réaliser', text: 'Développer, intégrer et tester la solution retenue.' },
      { name: 'Améliorer', text: 'Suivre les résultats et faire évoluer la solution.' },
    ],
    link: 'Voir la méthodologie',
  },

  proof: {
    label: 'Nos limites',
    title: 'Ce que nous ne promettons pas',
    refusals,
    caseLabel: 'Situation typique',
    cases: [
      {
        title: 'Deux sources, un seul tableau de bord',
        text: 'Une usine suit sa production dans un ERP et ses arrêts machine dans des fichiers Excel. Nous relions les deux sources. Le directeur consulte un seul tableau de bord, mis à jour sans ressaisie.',
      },
      {
        title: 'Prévoir, mais pas tout de suite',
        text: 'Un directeur veut prévoir ses pannes, mais l’historique des arrêts est incomplet. Nous proposons d’abord d’améliorer la collecte, puis de réévaluer la prévision quand les données le permettent.',
      },
    ],
  },

  closing: ctaBanner,
};
