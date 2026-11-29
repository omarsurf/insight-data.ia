/**
 * assessment.ts — Ordre du questionnaire, identifiants des choix et règles
 * communes à la navigation, à la validation et au récapitulatif.
 */

/** Les six secteurs suivent l'ordre de la page Secteurs. */
export const sectorIds = ['1', '2', '3', '4', '5', '6'] as const;
export const commonQuestions = ['sector', 'tools', 'collection', 'analysis', 'decisions', 'automation'] as const;
export const topics = ['foundation', 'analytics', 'forecast', 'language', 'agents', 'vision'] as const;
export const questionIds = [...commonQuestions, 'interests', ...topics, 'outcome'] as const;
export type Topic = (typeof topics)[number];
export type QuestionId = (typeof questionIds)[number];

export const otherChoice = 'other';
export const otherLimit = 120;
export const assessmentMessageLimit = 4000;
export const priorityLimit = 3;

export const choices = {
  sector: sectorIds,
  tools: ['sheets', 'crm', 'erp', 'databases', 'business', 'unsure'],
  collection: ['separate', 'manual', 'connected', 'centralized', 'unsure'],
  analysis: ['status', 'variance', 'explanation', 'forecast', 'rarely'],
  decisions: ['offers', 'stock', 'teams', 'customers', 'rarely'],
  automation: ['time', 'errors', 'freshness', 'combine', 'littleImpact'],
  interests: topics,
  foundation: ['scattered', 'updates', 'consistency', 'access'],
  analytics: ['sales', 'margin', 'delays', 'retention'],
  forecast: ['demand', 'shortage', 'breakdowns', 'churn'],
  language: ['find', 'summarize', 'extract', 'draft'],
  agents: ['route', 'update', 'report', 'followUp'],
  vision: ['defects', 'count', 'packaging', 'equipment'],
  outcome: ['time', 'errors', 'decisions', 'anticipation'],
} as const satisfies Record<QuestionId, readonly string[]>;

export interface Answer {
  selected: string[];
  other: string;
}

export type Answers = Partial<Record<QuestionId, Answer>>;
export type AssessmentStep = QuestionId | 'priorities' | 'identity' | 'review';

/** Renvoie les écrans réellement traversés, dans l'ordre des sujets affichés. */
export function assessmentSteps(answers: Answers, priorities: Topic[]): AssessmentStep[] {
  const interests = answers.interests?.selected ?? [];
  const eligible = topics.filter((topic) => interests.includes(topic));
  return [
    ...commonQuestions,
    'interests',
    ...(eligible.length ? ['priorities' as const, ...eligible.filter((topic) => priorities.includes(topic))] : []),
    'outcome',
    'identity',
    'review',
  ];
}

/** Ces questions acceptent plusieurs réponses simultanées. */
export function allowsMultiple(id: QuestionId): boolean {
  return id === 'tools' || id === 'analysis' || id === 'decisions' || id === 'interests';
}

/** Ces choix décrivent une situation exclusive au sein d'une liste. */
export function exclusiveChoice(id: QuestionId): string | undefined {
  if (id === 'tools') return 'unsure';
  if (id === 'analysis' || id === 'decisions') return 'rarely';
}

/** Seuls les écrans de découverte et les sujets retenus demandent une réponse. */
export function requiresAnswer(id: QuestionId): boolean {
  return id !== 'interests' && id !== 'outcome';
}
