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

  problem: {
    label: 'Situations typiques',
    title: 'Ce que disent les directeurs',
    quotes: [
      '« J’ai mes chiffres à la fin du mois, quand il est trop tard pour agir. »',
      '« Chaque service a son fichier Excel, et aucun ne donne le même total. »',
      '« Mon rendement baisse et personne ne sait dire pourquoi. »',
    ],
    closing:
      'Nous ne commençons pas par imposer une technologie. Nous commençons par comprendre comment les données peuvent aider l’entreprise à mieux fonctionner.',
  },

  outcomes: {
    label: 'Le résultat',
    title: 'Ce que vous obtenez',
    items: [
      {
        title: 'Des indicateurs fiables',
        text: 'Vos ventes, coûts, stocks et rendements réunis dans un tableau de bord actualisé automatiquement.',
      },
      {
        title: 'Des rapports sans ressaisie',
        text: 'Les rapports et les alertes répétitifs sont produits à partir de vos systèmes.',
      },
      {
        title: 'Un avis de faisabilité',
        text: 'Avant tout développement avancé, vous savez ce que vos données permettent et ce qu’elles ne permettent pas encore.',
      },
    ],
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
