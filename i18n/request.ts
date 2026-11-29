/**
 * request.ts — Langue et libellés de la requête en cours.
 * La langue vient du segment [locale] de l'URL, lu par next/root-params,
 * ce qui laisse les pages statiques.
 */
import * as rootParams from 'next/root-params';
import { notFound } from 'next/navigation';
import { hasLocale } from 'next-intl';
import { getRequestConfig } from 'next-intl/server';
import { routing } from './routing';

export default getRequestConfig(async ({ locale }) => {
  // La langue est toujours revalidée, d'où qu'elle vienne : elle sert à
  // construire un chemin de fichier.
  const candidate = locale ?? (await rootParams.locale());
  if (!hasLocale(routing.locales, candidate)) notFound();

  return {
    locale: candidate,
    messages: (await import(`../messages/${candidate}.json`)).default,
  };
});
