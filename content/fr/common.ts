/**
 * common.ts — Contenu français commun à plusieurs pages.
 * La maturité des données et le diagnostic reprennent le texte de
 * SOURCE.md. Le bandeau, le parcours et les refus viennent de la passe éditoriale
 * validée par le fondateur ; les phrases de réserve y sont intactes.
 */
import type { AssessmentIntro, CtaContent, ReadinessContent, VisionContent } from '../types';

export const ctaBanner: CtaContent = {
  title: 'Commencez par un diagnostic gratuit',
  paragraphs: [
    'Nous examinons votre situation et vos données, puis vous remettons une synthèse : constats, solutions envisageables et première appréciation de faisabilité.',
  ],
  cta: 'Demander un diagnostic gratuit',
};

/** Maturité des données : sur la page Méthodologie. */
export const readiness: ReadinessContent = {
  label: 'Maturité des données et faisabilité',
  title: 'La bonne solution commence par de bonnes fondations',
  paragraphs: [
    'Les possibilités offertes par la Data Science et l’intelligence artificielle dépendent du problème étudié, des données disponibles et des conditions dans lesquelles la solution devra fonctionner.',
    'Nous évaluons ces éléments avant de recommander une technologie avancée.',
  ],
  cases: [
    {
      stroke: 'solid',
      title: 'Quand vos données sont prêtes',
      text: 'Lorsque les données sont suffisamment adaptées à la problématique, nous pouvons étudier le développement d’analyses avancées, de modèles prédictifs ou d’applications d’intelligence artificielle.',
    },
    {
      stroke: 'dashed',
      title: 'Quand vos données doivent être améliorées',
      text: 'Lorsque les données sont dispersées, incomplètes ou insuffisantes, nous pouvons proposer une première phase de structuration, de validation ou d’amélioration de la collecte.',
    },
    {
      stroke: 'short',
      title: 'Quand une solution plus simple convient mieux',
      text: 'Certaines problématiques peuvent être résolues plus efficacement par un tableau de bord, une analyse statistique ou une automatisation fondée sur des règles, sans développer de modèle complexe.',
    },
  ],
};

/** Le parcours en six stations de l'accueil : une phrase par station. */
export const vision: VisionContent = {
  label: 'Le parcours',
  title: 'De vos données brutes à de meilleures décisions.',
  paragraphs: ['Six capacités à activer selon vos données et vos priorités.'],
  stations: [
    {
      id: '01',
      name: 'Connecter',
      title: 'Organiser et connecter les données',
      text: 'Une source fiable au lieu de fichiers contradictoires.',
      figure: {
        input: 'Fichiers dispersés',
        process: 'Réconciliation',
        output: 'Base de données',
      },
    },
    {
      id: '02',
      name: 'Visualiser',
      title: 'Rendre les performances visibles',
      text: 'Les bons indicateurs, disponibles avant qu’il soit trop tard.',
      figure: {
        input: 'Lignes brutes',
        process: 'Agrégation',
        output: 'Tableau de bord',
      },
    },
    {
      id: '03',
      name: 'Comprendre',
      title: 'Comprendre les résultats',
      text: 'Voir ce qui fait varier les résultats et où agir.',
      figure: {
        input: 'Résultats qui varient',
        process: 'Comparaison',
        output: 'Facteur explicatif',
      },
    },
    {
      id: '04',
      name: 'Prévoir',
      title: 'Anticiper certains événements',
      text: 'Anticiper lorsque l’historique est suffisamment fiable.',
      figure: {
        input: 'Historique observé',
        process: 'Ajustement',
        output: 'Modèle prédictif',
      },
    },
    {
      id: '05',
      name: 'Automatiser',
      title: 'Simplifier les opérations',
      text: 'Supprimer les ressaisies et accélérer les rapports et les alertes.',
      figure: {
        input: 'Ressaisies',
        process: 'Enchaînement',
        output: 'Rapport automatisé',
      },
    },
    {
      id: '06',
      name: 'Innover',
      title: 'Développer de nouvelles capacités',
      text: 'Tester l’IA uniquement là où elle crée un gain mesurable.',
      figure: {
        input: 'Pistes testées',
        process: 'Mesure du gain',
        output: 'Application retenue',
      },
    },
  ],
  note: 'Commencez là où votre besoin est le plus urgent.',
  flow: { from: 'Données brutes', to: 'Décision' },
  solutionLink: 'Voir cette solution',
  conclusion: {
    text: 'Nous identifions le premier maillon qui bloque vos décisions.',
    cta: 'Trouver mon point de départ',
  },
};

/** Ce que la société refuse de promettre : sur l'accueil et sur la page À propos. */
export const refusals: string[] = [
  'Pas de résultat garanti avant d’avoir vu les données.',
  'Pas d’IA là où un tableau de bord suffit.',
  'Pas de projet lancé sans historique exploitable.',
];

/** Le diagnostic gratuit : introduction de la page Diagnostic. */
export const assessmentIntro: AssessmentIntro = {
  label: 'Diagnostic gratuit',
  title: 'Un premier état des lieux, gratuit et sans engagement',
  paragraphs: [
    'Vous voulez mieux utiliser vos données, mais vous ne savez pas par où commencer ?',
    'Nous proposons un premier diagnostic gratuit et sans engagement pour identifier les opportunités et les premières pistes d’amélioration.',
  ],
  includesTitle: 'Que comprend le diagnostic ?',
  items: [
    {
      title: 'Évaluation de l’infrastructure de données',
      text: 'Premier examen de l’organisation des données et des systèmes existants.',
    },
    {
      title: 'Contrôle de la qualité des données',
      text: 'Évaluation ciblée de la disponibilité et de la qualité des données à partir d’un échantillon convenu, lorsque cela est possible.',
    },
    {
      title: 'Évaluation de la maturité numérique',
      text: 'Identification des principaux besoins en matière de digitalisation et d’organisation des informations.',
    },
    {
      title: 'Évaluation de la faisabilité IA',
      text: 'Identification des applications potentielles de Data Science, de Machine Learning, de Computer Vision et d’intelligence artificielle.',
    },
    {
      title: 'Identification des opportunités métier',
      text: 'Priorisation des opportunités selon leur intérêt potentiel, leur faisabilité et les ressources nécessaires.',
    },
  ],
};
