/**
 * screen-parts.tsx — Petites pièces de dessin partagées par les scènes des écrans animés.
 * Panneau titré, pastille d'état, et fonctions qui fixent le retard d'un mouvement.
 */
import type { CSSProperties, ReactNode } from 'react';

/**
 * Retard d'un mouvement, en secondes : la variable --at est lue par les classes s-* du CSS.
 * @param length Longueur réelle d'un tracé (.s-draw), via la variable --length — voir `traceLength`.
 */
export function at(seconds: number, length?: number): CSSProperties {
  return { '--at': seconds, ...(length !== undefined && { '--length': length }) } as CSSProperties;
}

/** Point d'une courbe de Bézier cubique au paramètre t (0 à 1). */
function cubicAt(p0: number, p1: number, p2: number, p3: number, t: number): number {
  const u = 1 - t;
  return u ** 3 * p0 + 3 * u ** 2 * t * p1 + 3 * u * t ** 2 * p2 + t ** 3 * p3;
}

/**
 * Longueur réelle d'un tracé SVG (commandes M, L, H, C, S), par segments et courbes de Bézier
 * cubiques échantillonnées en 24 points. Remplace l'attribut `pathLength`, dont l'interaction
 * avec stroke-dasharray/stroke-dashoffset est mal prise en charge par certaines versions de
 * WebKit (Safari, Chrome sur iOS) : le tracé reste invisible.
 */
export function traceLength(d: string): number {
  const tokens = d.match(/[MLHCS]|-?\d*\.?\d+/g) ?? [];
  let i = 0;
  const next = () => Number(tokens[i++]);
  let x = 0, y = 0, cx = 0, cy = 0, length = 0, afterCurve = false;
  while (i < tokens.length) {
    const command = tokens[i++];
    if (command === 'M') { x = next(); y = next(); afterCurve = false; }
    else if (command === 'L') {
      const nx = next(), ny = next();
      length += Math.hypot(nx - x, ny - y);
      x = nx; y = ny; afterCurve = false;
    } else if (command === 'H') {
      const nx = next();
      length += Math.abs(nx - x);
      x = nx; afterCurve = false;
    } else if (command === 'C' || command === 'S') {
      const [p1x, p1y] = command === 'C' ? [next(), next()] : afterCurve ? [2 * x - cx, 2 * y - cy] : [x, y];
      const p2x = next(), p2y = next();
      const ex = next(), ey = next();
      let px = x, py = y;
      for (let step = 1; step <= 24; step++) {
        const t = step / 24;
        const nx = cubicAt(x, p1x, p2x, ex, t);
        const ny = cubicAt(y, p1y, p2y, ey, t);
        length += Math.hypot(nx - px, ny - py);
        px = nx; py = ny;
      }
      cx = p2x; cy = p2y; x = ex; y = ey; afterCurve = true;
    }
  }
  return length;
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
