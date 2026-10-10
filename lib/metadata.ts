/**
 * metadata.ts — Métadonnées communes à toutes les pages.
 * Pose le titre, la description, l'URL canonique, les alternatives de
 * langue, dont x-default vers le français (règle L7), et les balises
 * Open Graph (PRD, section 9.4).
 */
import type { Metadata } from 'next';
import { getPathname } from '@/i18n/navigation';
import { routing, type Locale } from '@/i18n/routing';
import { hrefFor, type PageRoute } from './routes';

/** Adresse publique du site ; provisoire tant que le domaine n'est pas choisi. */
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000';

/** Nom de la société, tel qu'il figure dans les métadonnées. */
export const siteName = 'Insight Data & AI';

/** Chemin public d'une page dans une langue, par exemple « /fr/secteurs ». */
export function pathFor(route: PageRoute, locale: Locale): string {
  return getPathname({ href: hrefFor(route, locale), locale });
}

/** Chemins de la page dans chaque langue, plus x-default vers le français. */
export function languageAlternates(route: PageRoute): Record<string, string> {
  const languages = Object.fromEntries(routing.locales.map((locale) => [locale, pathFor(route, locale)]));
  return { ...languages, 'x-default': pathFor(route, routing.defaultLocale) };
}

/**
 * Construit les métadonnées d'une page.
 * @param route Page concernée.
 * @param locale Langue de la page.
 * @param title Titre de la page, sans le nom du site.
 * @param description Description de la page, unique par page et par langue.
 */
export function buildMetadata(route: PageRoute, locale: Locale, title: string, description: string): Metadata {
  const url = pathFor(route, locale);

  return {
    title,
    description,
    alternates: { canonical: url, languages: languageAlternates(route) },
    openGraph: { type: 'website', siteName, title, description, url, locale },
  };
}
