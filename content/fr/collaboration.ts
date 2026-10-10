/**
 * collaboration.ts — Contenu français de la page Collaboration.
 * Texte de la section 07 de SOURCE.md, retouché par la passe éditoriale validée par le fondateur ; listes et réserves intactes (règle E1). Les
 * titres sont les traductions du lot 4, validées par le fondateur ;
 * « Data & AI » y reste tel quel, à sa demande.
 */
import type { CollaborationContent } from '../types';

export const collaboration: CollaborationContent = {
  intro: {
    label: 'Nos modalités de collaboration',
    title: 'Quatre façons de travailler ensemble',
    paragraphs: [
      'Nous pouvons intervenir sur un projet précis, accompagner une transformation progressive ou développer une plateforme intégrée.',
    ],
  },
  items: [
    {
      title: 'Conseil Data & AI',
      text: 'Diagnostic, études de faisabilité, analyse des données et accompagnement dans la définition des priorités.',
    },
    {
      title: 'Développement d’un projet précis',
      text: 'Conception et développement d’une solution répondant à une problématique définie.',
    },
    {
      title: 'Plateformes Data & AI intégrées',
      text: 'Développement de plateformes réunissant intégration de données, tableaux de bord, analyses, automatisations et applications d’intelligence artificielle.',
    },
    {
      title: 'Accompagnement continu et évolution',
      text: 'Maintenance, supervision, amélioration et évolution des solutions déployées.',
    },
  ],
  outro: [
    'Les modalités de collaboration peuvent prendre la forme d’un projet ponctuel, de plusieurs phases successives ou d’un abonnement de services.',
  ],
};
