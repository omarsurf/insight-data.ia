/**
 * form-parts.tsx — Éléments communs aux deux formulaires : consentement,
 * champ piège, bandeau d'échec et bouton d'envoi (design system, 7.15).
 */
import type { ReactNode } from 'react';
import type { UseFormRegisterReturn } from 'react-hook-form';
import type { FormCommonContent } from '@/content/types';
import { AlertIcon } from '../icons';
import { FieldError } from './fields';

interface ConsentProps {
  id: string;
  label: string;
  error?: string;
  registration: UseFormRegisterReturn;
  /** Lien vers la politique de confidentialité, rendu côté serveur. */
  privacyLink: ReactNode;
}

/** Case de consentement, suivie du lien vers la politique de confidentialité. */
export function Consent({ id, label, error, registration, privacyLink }: ConsentProps) {
  return (
    <div className="field">
      <label className="check">
        <input id={id} type="checkbox" aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : undefined} {...registration} />
        <span>{label}</span>
      </label>
      <FieldError id={id} message={error} />
      {privacyLink}
    </div>
  );
}

/**
 * Champ piège (PRD, section 8.5) : hors de l'écran, du parcours au clavier
 * et des lecteurs d'écran. Seul un envoi automatisé le remplit.
 */
export function Trap({ registration }: { registration: UseFormRegisterReturn }) {
  return (
    <div className="sr-only" aria-hidden="true">
      <input type="text" tabIndex={-1} autoComplete="off" {...registration} />
    </div>
  );
}

interface SubmitRowProps {
  common: FormCommonContent;
  /** Libellé du bouton principal. */
  label: string;
  isSubmitting: boolean;
  hasFailed: boolean;
  /** Adresse de contact, rendue côté serveur. */
  contactLine: ReactNode;
  /** Bouton secondaire placé avant le bouton principal. */
  children?: ReactNode;
}

/** Bandeau d'échec d'envoi, s'il y a lieu, puis les boutons. */
export function SubmitRow({ common, label, isSubmitting, hasFailed, contactLine, children }: SubmitRowProps) {
  return (
    <>
      {hasFailed && (
        <div className="form-alert" role="alert">
          <AlertIcon />
          <div className="grid gap-1">
            <p>{common.failure}</p>
            {contactLine}
          </div>
        </div>
      )}
      <div className="flex flex-wrap gap-3">
        {children}
        <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
          {isSubmitting ? common.sending : label}
        </button>
      </div>
    </>
  );
}
