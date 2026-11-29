/**
 * use-draft.ts — Conservation de la saisie dans l'onglet (PRD, section 8.3).
 * La saisie survit à un rechargement et à un changement de langue, et
 * disparaît à la fermeture de l'onglet. Le consentement et le champ piège
 * ne sont jamais conservés.
 */
import { useEffect } from 'react';
import type { DefaultValues, FieldValues, UseFormReturn } from 'react-hook-form';

/**
 * Restaure la saisie au chargement, puis l'enregistre à chaque changement.
 * @param key Nom de la saisie dans le stockage de session.
 * @returns La fonction qui efface la saisie, à appeler après un envoi réussi.
 */
export function useDraft<T extends FieldValues>(key: string, form: UseFormReturn<T>, empty: T, migrate?: (saved: Record<string, unknown>) => Record<string, unknown>): () => void {
  useEffect(() => {
    // Le stockage peut être indisponible (navigation privée stricte) : le formulaire fonctionne sans.
    try {
      const saved = sessionStorage.getItem(key);
      if (saved) {
        const values = JSON.parse(saved);
        form.reset({ ...empty, ...(migrate ? migrate(values) : values), consent: false, website: '' } as DefaultValues<T>);
      }
    } catch {}

    return form.subscribe({
      formState: { values: true },
      callback: ({ values }) => {
        try {
          sessionStorage.setItem(key, JSON.stringify({ ...values, consent: false, website: '' }));
        } catch {}
      },
    });
  }, [key, form, empty, migrate]);

  return () => {
    try {
      sessionStorage.removeItem(key);
    } catch {}
  };
}
