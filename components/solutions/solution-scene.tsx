/**
 * solution-scene.tsx — Choisit l'écran animé du domaine et lui passe ses textes.
 * Les six écrans partagent la base `Screen` ; seule la scène intérieure change.
 */
import { getScenesContent } from '@/content';
import type { Locale } from '@/i18n/routing';
import type { SolutionId } from '@/lib/solutions';
import { AnalyzeScene } from './scenes/analyze-scene';
import { AutomateScene } from './scenes/automate-scene';
import { InnovateScene } from './scenes/innovate-scene';
import { OrganizeScene } from './scenes/organize-scene';
import { PredictScene } from './scenes/predict-scene';
import { VisualizeScene } from './scenes/visualize-scene';

/** Écran animé du domaine `id`, dans la langue demandée. */
export function SolutionScene({ id, locale }: { id: SolutionId; locale: Locale }) {
  const scenes = getScenesContent(locale);
  switch (id) {
    case '01': return <OrganizeScene labels={scenes['01']} />;
    case '02': return <VisualizeScene labels={scenes['02']} />;
    case '03': return <AnalyzeScene labels={scenes['03']} />;
    case '04': return <PredictScene labels={scenes['04']} />;
    case '05': return <AutomateScene labels={scenes['05']} />;
    case '06': return <InnovateScene labels={scenes['06']} />;
  }
}
