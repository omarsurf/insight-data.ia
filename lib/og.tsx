/**
 * og.tsx — Image Open Graph d'une page (PRD, section 9.4).
 * Fond de page, symbole complet du logo, nom de la société et titre de la
 * page dans sa langue. Rendue par next/og, hors du navigateur : les
 * couleurs des jetons y sont recopiées, faute de variables CSS.
 */
import { ImageResponse } from 'next/og';
import type { Locale } from '@/i18n/routing';
import en from '@/messages/en.json';
import fr from '@/messages/fr.json';
import { siteName } from './metadata';
import type { SolutionId } from './solutions';

const messages = { fr, en };

/** Jetons du design system : canvas, ink, ink-muted, accent, et blanc du logo. */
const color = { canvas: '#0A1428', ink: '#F4F6F9', muted: '#9FB0C7', accent: '#19C6E8', white: '#FFFFFF' };

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = 'image/png';

/** Page illustrée : une page fixe, par sa clé de titre, ou un domaine de solutions. */
export type OgPage = keyof typeof fr.pages | SolutionId;

/** Symbole complet du logo, recopié de components/logo.tsx avec ses couleurs. */
function Mark({ size }: { size: number }) {
  const inner = [[10, 2.3], [21, 3], [32, 3.6], [43, 3], [54, 2.3]];
  return (
    <svg width={size} height={size} viewBox="0 0 64 64">
      <path fill="none" stroke={color.white} strokeOpacity="0.3" strokeWidth="0.7" strokeLinecap="round" d="M8 15L19 10M8 15L19 21M8 27L19 21M8 27L19 32M8 41L19 32M8 41L19 43M8 52L19 43M8 52L19 54" />
      <path fill="none" stroke={color.white} strokeOpacity="0.3" strokeWidth="0.7" strokeLinecap="round" d="M56 12L45 10M56 12L45 21M56 25L45 21M56 25L45 32M56 37L45 32M56 37L45 43M56 50L45 43M56 50L45 54" />
      <path fill="none" stroke={color.accent} strokeOpacity="0.7" strokeWidth="0.9" strokeLinecap="round" d="M19 10L28 10M19 21L28 21M19 32L28 32M19 43L28 43M19 54L28 54M45 10L36 10M45 21L36 21M45 32L36 32M45 43L36 43M45 54L36 54" />
      <rect fill={color.accent} x="28" y="4" width="8" height="56" rx="4" />
      {[19, 45].map((cx) => inner.map(([cy, r]) => <circle key={`${cx}-${cy}`} fill={color.white} cx={cx} cy={cy} r={r} />))}
      {[15, 27, 41, 52].map((cy) => <circle key={`l${cy}`} fill={color.white} fillOpacity="0.55" cx="8" cy={cy} r="1.9" />)}
      {[12, 25, 37, 50].map((cy) => <circle key={`r${cy}`} fill={color.white} fillOpacity="0.55" cx="56" cy={cy} r="1.9" />)}
    </svg>
  );
}

/** Titre de la page dans la langue demandée. */
function titleOf(page: OgPage, locale: Locale): string {
  const { pages, solutions } = messages[locale];
  return page in solutions ? solutions[page as SolutionId] : pages[page as keyof typeof pages];
}

/** Produit l'image Open Graph d'une page dans une langue. */
export function ogImage(page: OgPage, locale: Locale): ImageResponse {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 72, background: color.canvas, color: color.ink }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
          <Mark size={96} />
          <div style={{ fontSize: 32, color: color.muted }}>{siteName}</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
          <div style={{ width: 96, height: 4, borderRadius: 2, background: color.accent }} />
          <div style={{ fontSize: 68, fontWeight: 700, lineHeight: 1.1, maxWidth: 1000 }}>{titleOf(page, locale)}</div>
        </div>
      </div>
    ),
    ogSize,
  );
}
