/**
 * solution-intro.tsx — Ouverture commune des six pages de domaine.
 * Titre, filet discret, texte de présentation, puis l'écran animé : mêmes dimensions et
 * mêmes espacements sur les six pages. Le bloc se place dans la colonne de contenu de
 * `PageBody`, qui laisse 48 px entre ses enfants.
 */
import type { ReactNode } from 'react';

interface SolutionIntroProps {
  /** Titre d'introduction du domaine. */
  title: string;
  /** Accroche et paragraphes de présentation. */
  children: ReactNode;
  /** Écran animé du domaine. */
  scene: ReactNode;
}

export function SolutionIntro({ title, children, scene }: SolutionIntroProps) {
  // Sous l'écran : 64 px sur ordinateur, 48 px sur tablette, 40 px sur mobile. Le parent laisse
  // déjà 48 px, d'où la marge de +16 px (ordinateur) et de -8 px (mobile).
  return (
    <div className="-mb-2 md:mb-0 lg:mb-4">
      <p className="t-h2 font-bold">{title}</p>
      <hr className="mt-6 mb-8 border-rule/60" />
      <div className="grid max-w-[800px] gap-6">{children}</div>
      <div className="mt-7 md:mt-10">{scene}</div>
    </div>
  );
}
