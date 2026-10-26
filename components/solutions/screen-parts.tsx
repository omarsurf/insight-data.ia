/**
 * screen-parts.tsx — Petites pièces de dessin partagées par les scènes des écrans animés.
 * Panneau titré, pastille d'état, et fonctions qui fixent le retard d'un mouvement.
 */
import type { CSSProperties, ReactNode } from 'react';

/** Retard d'un mouvement, en secondes : la variable --at est lue par les classes s-* du CSS. */
export function at(seconds: number): CSSProperties {
  return { '--at': seconds } as CSSProperties;
}

/** Un point qui parcourt un lien : retard et déplacement (dx, dy) en unités de dessin. */
export function flow(seconds: number, dx: number, dy: number): CSSProperties {
  return { '--at': seconds, '--dx': `${dx}px`, '--dy': `${dy}px` } as CSSProperties;
}

interface PanelProps {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  sub?: string;
}

/** Panneau du dessin : fond de carte, filet, titre et sous-titre facultatif (angle de 6 px = --radius-base). */
export function Panel({ x, y, w, h, title, sub }: PanelProps) {
  return (
    <g>
      <rect className="sv-panel" x={x} y={y} width={w} height={h} rx="6" />
      <text className="sv-title" x={x + 14} y={y + 24}>{title}</text>
      {sub && <text className="sv-sub" x={x + 14} y={y + 41}>{sub}</text>}
    </g>
  );
}

interface ChipProps {
  x: number;
  y: number;
  w: number;
  /** Teinte : accent (par défaut), réussite ou erreur. */
  tone?: 'accent' | 'ok' | 'err';
  children: ReactNode;
}

/** Pastille d'état de 20 px de haut ; le texte est centré dans la largeur donnée. */
export function Chip({ x, y, w, tone = 'accent', children }: ChipProps) {
  const fill = { accent: 'f-tint', ok: 'f-ok-tint', err: 'f-err-tint' }[tone];
  const text = { accent: 'f-accent', ok: 'f-ok', err: 'f-err' }[tone];
  return (
    <g>
      <rect className={fill} x={x} y={y} width={w} height="20" rx="10" />
      <text className={`sv-sub ${text}`} x={x + w / 2} y={y + 14} textAnchor="middle">{children}</text>
    </g>
  );
}

interface LinesProps {
  x: number;
  y: number;
  /** Nombre de caractères au plus par ligne. */
  max: number;
  /** Écart entre deux lignes. */
  step?: number;
  className?: string;
  children: string;
}

/** Texte SVG sur plusieurs lignes : le SVG ne retourne pas à la ligne, on coupe aux espaces. */
export function Lines({ x, y, max, step = 15, className, children }: LinesProps) {
  const lines: string[] = [];
  for (const word of children.split(' ')) {
    const last = lines[lines.length - 1];
    if (last !== undefined && `${last} ${word}`.length <= max) lines[lines.length - 1] = `${last} ${word}`;
    else lines.push(word);
  }
  return (
    <text className={className} x={x} y={y}>
      {lines.map((line, index) => <tspan key={line} x={x} dy={index === 0 ? 0 : step}>{line}</tspan>)}
    </text>
  );
}
