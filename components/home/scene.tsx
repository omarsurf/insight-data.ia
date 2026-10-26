/**
 * scene.tsx — Scène du parcours, sur l'accueil : second moment fort du site.
 * Une introduction éditoriale est suivie d'un parcours interactif : les étapes
 * sont sélectionnées une par une et le schéma met à jour son repère associé.
 */
import type { VisionContent } from '@/content/types';
import { getLocale } from 'next-intl/server';
import type { Locale } from '@/i18n/routing';
import { getPathname } from '@/i18n/navigation';
import { hrefFor } from '@/lib/routes';
import { SceneClient } from './scene-client';

interface SceneProps {
  content: VisionContent;
}

export async function Scene({ content }: SceneProps) {
  const locale = (await getLocale()) as Locale;
  const stationHrefs = content.stations.map(s => getPathname({ href: hrefFor({ solutionId: s.id }, locale), locale }));
  const assessmentHref = getPathname({ href: '/assessment', locale });
  return <SceneClient content={content} stationHrefs={stationHrefs} assessmentHref={assessmentHref} />;
}
