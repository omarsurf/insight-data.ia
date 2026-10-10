/**
 * form-panel.tsx — Panneau d'un formulaire, rendu côté serveur.
 * Porte les repères d'angle et le titre, prépare le lien vers la politique
 * de confidentialité et l'adresse de contact, et affiche, sans JavaScript,
 * le message qui remplace le formulaire (design system, section 7.15).
 */
import type { ReactNode } from 'react';
import { getTranslations } from 'next-intl/server';
import { Link } from '../app-link';

/** Adresse e-mail de contact ; attendue du fondateur (PRD, section 14, Q4). */
const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL;

/** Adresse de contact en lien, ou la mention « Coordonnées à venir ». */
export async function ContactLine() {
  if (contactEmail) return <a className="form-link" href={`mailto:${contactEmail}`}>{contactEmail}</a>;
  const t = await getTranslations('footer');
  return <span className="t-small text-ink-muted">{t('contactPending')}</span>;
}

/** Lien vers la politique de confidentialité, placé sous la case de consentement. */
export function PrivacyLink({ label }: { label: string }) {
  return <Link className="form-link" href="/privacy">{label}</Link>;
}

interface FormPanelProps {
  title: string;
  /** Message affiché sans JavaScript. */
  noScript: string;
  /** Le formulaire, composant client. */
  children: ReactNode;
}

export function FormPanel({ title, noScript, children }: FormPanelProps) {
  return (
    <div className="form corners">
      <h2 className="t-h3">{title}</h2>
      <div className="no-script">
        <p>{noScript}</p>
        <ContactLine />
      </div>
      {children}
    </div>
  );
}
