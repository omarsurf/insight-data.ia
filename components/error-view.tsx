/**
 * error-view.tsx — Composition commune aux pages d'erreur (design system,
 * section 7.19) : le tracé s'interrompt au milieu, la suite est hachurée.
 * Sans accès serveur, pour servir à la page 404 comme à la limite d'erreur.
 */
import type { ReactNode } from 'react';
import { Trace } from './glyph';

interface ErrorViewProps {
  /** Étiquette mono, par exemple « 404 ». */
  label: string;
  title: string;
  text: string;
  /** Vrai pour une erreur serveur : le titre passe en couleur d'erreur. */
  isServerError?: boolean;
  /** Le lien ou le bouton proposé au visiteur. */
  children: ReactNode;
}

export function ErrorView({ label, title, text, isServerError = false, children }: ErrorViewProps) {
  return (
    <section className="wrap grid gap-8 py-16 lg:py-24">
      <div className="grid gap-6">
        <span className="label">{label}</span>
        <h1 className={`t-h1 ${isServerError ? 'text-error' : ''}`}>{title}</h1>
        <p className="t-lead max-w-[68ch] text-ink-muted">{text}</p>
        <div>{children}</div>
      </div>
      {/* Le tracé n'occupe que la première moitié ; la seconde est hachurée. */}
      <div className="broken-trace" aria-hidden="true">
        <div className="overflow-hidden"><div className="w-[200%]"><Trace /></div></div>
        <div className="hatch" />
      </div>
    </section>
  );
}
