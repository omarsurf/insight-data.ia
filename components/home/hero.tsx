/**
 * hero.tsx — Hero de la page d'accueil.
 * Composition centrée sur le fond animé « Plasma », à la hauteur de la
 * fenêtre : titre en deux phrases, dont la première est parcourue par un
 * reflet, une phrase d'explication, un bouton clair et un bouton
 * translucide. Le hero passe sous l'en-tête flottant.
 * Le tracé des six stations (même composant qu'en pied de page) signe
 * discrètement le parcours dès ce premier écran (retour éditorial).
 */
import type { HomeContent } from '@/content/types';
import { ButtonLink } from '../button-link';
import { Trace } from '../glyph';
import { Plasma } from '../plasma';

export async function Hero({ content }: { content: HomeContent['hero'] }) {
  return (
    <section className="hero" aria-labelledby="hero-title">
      {/* Fond décoratif : sa couleur vient du jeton « plasma ». */}
      <div className="absolute inset-0" aria-hidden="true">
        <Plasma color="var(--color-plasma)" fade={0.25} brightness={0.5} shine={0.5} opacity={0.55} quality={0.5} dpr={1} />
      </div>

      <div className="wrap hero-body">
        <h1 id="hero-title" className="t-display">
          {content.titleLines.map((line, index) => (
            // Le reflet ne parcourt que la première phrase.
            <span key={line} className="hero-line"><span className={index === 0 ? 'shiny' : undefined}>{line}</span> </span>
          ))}
        </h1>
        <p className="t-lead hero-text max-w-[56ch]">{content.text}</p>
        <div className="flex flex-wrap justify-center gap-4">
          <ButtonLink href="/assessment" variant="light">{content.primaryCta}</ButtonLink>
          <ButtonLink href="/solutions" variant="glass">{content.secondaryCta}</ButtonLink>
        </div>
      </div>

      {/* Signature discrète du parcours, en superposition basse ; ne change pas la hauteur du hero. */}
      <div className="hero-trace" aria-hidden="true"><Trace /></div>
    </section>
  );
}
