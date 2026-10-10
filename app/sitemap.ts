/**
 * sitemap.ts — Plan du site : les 32 URL, chacune avec ses alternatives de
 * langue (PRD, section 9.4).
 */
import type { MetadataRoute } from 'next';
import { routing } from '@/i18n/routing';
import { languageAlternates, pathFor, siteUrl } from '@/lib/metadata';
import { allRoutes } from '@/lib/routes';

export default function sitemap(): MetadataRoute.Sitemap {
  return allRoutes.flatMap((route) => {
    const languages = Object.fromEntries(
      Object.entries(languageAlternates(route)).map(([language, path]) => [language, siteUrl + path]),
    );
    return routing.locales.map((locale) => ({ url: siteUrl + pathFor(route, locale), alternates: { languages } }));
  });
}
