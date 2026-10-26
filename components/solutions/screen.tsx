/**
 * screen.tsx — Base commune des six écrans animés des pages de domaine.
 * Fournit le cadre fin de l'écran, sa barre latérale et sa barre de titre ; chaque scène
 * ne dessine que son intérieur, en SVG (repère de 810 × 456). Mêmes dimensions, mêmes
 * bordures et même rythme pour les six. Styles et mouvements : `.screen*` dans globals.css.
 */
import type { ReactNode } from 'react';

interface ScreenProps {
  /** Description lue par les lecteurs d'écran, à la place du dessin. */
  description: string;
  title: string;
  /** Pastille d'état à côté du titre. */
  status: string;
  /** Texte discret à droite de la barre de titre. */
  meta?: string;
  /** Icône allumée de la barre latérale (0 à 2). */
  active?: 0 | 1 | 2;
  /** Contenu SVG de la scène, dans un repère de 810 × 456. */
  children: ReactNode;
}

/** Trois icônes de navigation, en trait fin : modules, activité, information. */
const icons = [
  <g key="modules"><rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="14" y="14" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /></g>,
  <polyline key="activity" points="22 12 18 12 15 21 9 3 6 12 2 12" />,
  <g key="info"><circle cx="12" cy="12" r="10" /><line x1="12" y1="16" x2="12" y2="12" /><line x1="12" y1="8" x2="12.01" y2="8" /></g>,
];

/** Affiche l'écran : il remplit la largeur de son parent (1100 px au plus) sans changer de ratio. */
export function Screen({ description, title, status, meta, active = 1, children }: ScreenProps) {
  return (
    <div className="screen" role="img" aria-label={description}>
      <div className="screen-frame">
        <div className="screen-view">
          <div className="screen-canvas">
            <div className="screen-side">
              <span className="screen-mark" />
              {icons.map((icon, index) => (
                <svg key={index} className={index === active ? 'screen-icon is-on' : 'screen-icon'} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  {icon}
                </svg>
              ))}
            </div>
            <div className="screen-main">
              <div className="screen-bar">
                <div className="screen-heading">
                  <span className="screen-title">{title}</span>
                  <span className="screen-chip">{status}</span>
                </div>
                {meta && <span className="screen-meta">{meta}</span>}
              </div>
              <div className="screen-body">
                <svg className="screen-svg" viewBox="0 0 810 456" aria-hidden="true">{children}</svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
