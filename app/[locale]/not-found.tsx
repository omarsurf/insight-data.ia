/**
 * not-found.tsx — Page 404, dans la langue de l'URL.
 * Titre court et lien vers l'accueil, sur le tracé interrompu (design
 * system, section 7.19).
 */
import { getTranslations } from 'next-intl/server';
import { ButtonLink } from '@/components/button-link';
import { ErrorView } from '@/components/error-view';
import { PageShell } from '@/components/page-shell';

export default async function NotFound() {
  const t = await getTranslations('pages');

  return (
    <PageShell route={{ path: '/' }}>
      <ErrorView label="404" title={t('notFound')} text={t('notFoundText')}>
        <ButtonLink href="/" variant="outline">{t('backHome')}</ButtonLink>
      </ErrorView>
    </PageShell>
  );
}
