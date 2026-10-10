/**
 * opengraph-image.tsx — Image Open Graph d'un domaine de solutions, dans sa langue.
 */
import { notFound } from 'next/navigation';
import type { Locale } from '@/i18n/routing';
import { ogContentType, ogImage, ogSize } from '@/lib/og';
import { findSolutionBySlug } from '@/lib/solutions';

export const size = ogSize;
export const contentType = ogContentType;

export default async function Image({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  const solution = findSolutionBySlug(slug, locale as Locale);
  if (!solution) notFound();
  return ogImage(solution.id, locale as Locale);
}
