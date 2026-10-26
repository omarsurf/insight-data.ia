/**
 * page-shell.tsx — Enveloppe commune à toutes les pages.
 * Lien d'évitement, en-tête, contenu principal et pied de page. Chaque page
 * lui indique sa route, ce qui permet au sélecteur de langue de mener à la
 * page équivalente.
 */
import type { ReactNode } from 'react';
import { getTranslations } from 'next-intl/server';
import type { PageRoute } from '@/lib/routes';
import { SiteFooter } from './site-footer';
import { SiteHeader } from './site-header';

/**
 * Identifiant du contenu principal, propre à chaque page. Next.js garde la page
 * quittée dans le DOM, masquée (cacheComponents) : un identifiant commun ferait
 * viser au lien d'évitement le <main> de la page masquée.
 * @returns Par exemple « contenu » pour l'accueil, « contenu-about », « contenu-solutions-01 ».
 */
function mainId(route: PageRoute): string {
  if ('solutionId' in route) return `contenu-solutions-${route.solutionId}`;
  return route.path === '/' ? 'contenu' : `contenu${route.path.replaceAll('/', '-')}`;
}

export async function PageShell({ route, children }: { route: PageRoute; children: ReactNode }) {
  const t = await getTranslations('site');
  const id = mainId(route);

  return (
    <>
      <a
        href={`#${id}`}
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-20 focus:rounded-base focus:bg-accent focus:px-4 focus:py-3 focus:font-medium focus:text-canvas"
      >
        {t('skip')}
      </a>
      <SiteHeader route={route} />
      <main id={id} tabIndex={-1} className="outline-none">
        {children}
      </main>
      <SiteFooter route={route} />
    </>
  );
}
