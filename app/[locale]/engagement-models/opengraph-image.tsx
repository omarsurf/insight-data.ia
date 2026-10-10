/**
 * opengraph-image.tsx — Image Open Graph de cette page, dans sa langue.
 */
import type { Locale } from '@/i18n/routing';
import { ogContentType, ogImage, ogSize } from '@/lib/og';

export const size = ogSize;
export const contentType = ogContentType;

export default async function Image({ params }: { params: Promise<{ locale: string }> }) {
  return ogImage('collaboration', (await params).locale as Locale);
}
