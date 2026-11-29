/**
 * form-panel.tsx — Panneau d'un formulaire, rendu côté serveur.
 * Porte les repères d'angle et le titre, prépare le lien vers la politique
 * de confidentialité et l'adresse de contact, et affiche, sans JavaScript,
 * le message qui remplace le formulaire (design system, section 7.15).
 */
import type { ReactNode } from 'react';
import { contactEmail } from '@/lib/contact';

/** Affiche l'adresse de contact en lien. */
export function ContactLine() {
  return <a className="form-link" href={`mailto:${contactEmail}`}>{contactEmail}</a>;
}

interface FormPanelProps {
  title?: string;
  /** Message affiché sans JavaScript. */
  noScript: string;
  /** Le formulaire, composant client. */
  children: ReactNode;
}

/** Encadre le formulaire et son repli sans JavaScript. */
export function FormPanel({ title, noScript, children }: FormPanelProps) {
  return (
    <div className="form corners">
      {title && <h2 className="t-h3">{title}</h2>}
      <div className="no-script">
        <p>{noScript}</p>
        <ContactLine />
      </div>
      {children}
    </div>
  );
}
