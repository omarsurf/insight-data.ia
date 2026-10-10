'use client';

/**
 * error.tsx — Page d'erreur serveur, dans la langue de l'URL.
 * Une limite d'erreur est obligatoirement un composant client : ses textes
 * viennent donc directement des libellés, sans passer par le serveur.
 */
import { useParams } from 'next/navigation';
import { ErrorView } from '@/components/error-view';
import { routing } from '@/i18n/routing';
import en from '@/messages/en.json';
import fr from '@/messages/fr.json';

const messages = { fr, en };

export default function Error({ retry }: { error: Error; retry: () => void }) {
  const { locale } = useParams<{ locale: string }>();
  const t = messages[locale === 'en' ? 'en' : routing.defaultLocale].pages;

  return (
    <main>
      <ErrorView label="500" title={t.serverError} text={t.serverErrorText} isServerError>
        <button type="button" className="btn btn-outline" onClick={retry}>{t.retry}</button>
      </ErrorView>
    </main>
  );
}
