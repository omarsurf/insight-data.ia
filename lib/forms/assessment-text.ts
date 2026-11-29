/**
 * assessment-text.ts — Mise en texte des réponses dans la langue du
 * visiteur ou de l'équipe, à partir d'identifiants stables.
 */
import type { AssessmentFormContent } from '@/content/types';
import { assessmentSteps, otherChoice, type Answer, type Answers, type Topic } from './assessment';

/** Convertit les choix en libellés et insère la précision à la place d'« Autre ». */
export function answerText(answer: Answer | undefined, labels: Record<string, string>): string {
  return (answer?.selected ?? [])
    .map((id) => id === otherChoice ? answer?.other.trim() : labels[id])
    .filter(Boolean)
    .join(' · ');
}

/** Présente toutes les réponses actives, y compris les intérêts sans approfondissement. */
export function assessmentAnswerText(
  answers: Answers,
  priorities: Topic[],
  text: AssessmentFormContent,
): string {
  const lines: string[] = [];
  for (const step of assessmentSteps(answers, priorities)) {
    if (step === 'priorities' || step === 'identity' || step === 'review') continue;
    const question = text.questions[step];
    const answer = answerText(answers[step], question.options);
    if (answer) lines.push(`${question.summary} : ${answer}`);
  }
  return lines.join('\n');
}
