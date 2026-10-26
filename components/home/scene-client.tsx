'use client';

/**
 * scene-client.tsx — Parcours en six étapes.
 *
 * Parti pris visuel (synthèse de trois styles notés WCAG AAA) : ossature
 * Swiss (grille stricte, hiérarchie nette, espace), discipline dark OLED
 * (lueur minimale, contraste élevé), signature technique HUD en détail seul
 * (traits 1 px, libellés mono, équerres, légende de figure). Le futurisme
 * vient du détail, jamais de l'effet — un cabinet, pas un gadget.
 *
 * Desktop : rail d'étapes à gauche (sticky), fiche de l'étape active à droite.
 * Le rail se remplit en cyan jusqu'à l'étape courante : la progression
 * « données brutes → décision » est lisible d'un coup d'œil.
 *
 * Mobile : liste repliée, une étape ouverte à la fois.
 *
 * Mouvement : une seule animation porteuse par vue (fondu + 12 px, 250 ms),
 * plus le tracé du glyphe. Aucun pilotage par défilement (le scroll-jacking
 * est une cause documentée de gêne), tout est au clic.
 */

import { useState } from 'react';
import Link from 'next/link';
import type { VisionContent } from '@/content/types';
import { JourneyArt } from './journey-figure';

interface SceneClientProps {
  content: VisionContent;
  stationHrefs: string[];
  assessmentHref: string;
}

export function SceneClient({ content, stationHrefs, assessmentHref }: SceneClientProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [openIndex, setOpenIndex] = useState(0);
  const stations = content.stations;
  const total = stations.length;

  return (
    <section aria-labelledby="scene-title" className="journey">
      <div className="wrap journey-wrap">
        <header className="journey-head">
          <p className="label journey-head-label">{content.label}</p>
          <h2 id="scene-title" className="t-h2 journey-head-title">{content.title}</h2>
          {content.paragraphs?.[0] && (
            <p className="journey-head-lead">{content.paragraphs[0]}</p>
          )}
        </header>

        <div className="journey-body">
          {/* --- Rail des étapes (desktop) : index + progression --- */}
          <nav className="journey-rail" aria-label={content.label}>
            {/* Pattern ARIA « tabs » : le conteneur porte role=tablist et les
                onglets sont ses enfants directs. Pas de <ol>/<li> ici — un rôle
                ARIA sur une liste casse la sémantique de ses éléments. */}
            <div className="journey-rail-list" role="tablist" aria-orientation="vertical">
              {stations.map((station, index) => {
                const isActive = index === activeIndex;
                const isReached = index <= activeIndex;
                return (
                  <button
                    key={station.id}
                    type="button"
                    role="tab"
                    id={`scene-tab-${station.id}`}
                    aria-selected={isActive}
                    aria-controls={`scene-panel-${station.id}`}
                    className={`journey-rail-item${isReached ? ' is-reached' : ''}${isActive ? ' is-active' : ''}`}
                    onClick={() => setActiveIndex(index)}
                  >
                    <span className="journey-rail-num">{station.id}</span>
                    <span className="journey-rail-name">{station.name}</span>
                  </button>
                );
              })}
            </div>
            <p className="journey-rail-foot" aria-hidden="true">
              <span>{content.flow.from}</span>
              <span className="journey-rail-foot-arrow">→</span>
              <span>{content.flow.to}</span>
            </p>
          </nav>

          {/* --- Fiche de l'étape active (desktop) --- */}
          <div className="journey-view">
            {stations.map((station, index) => {
              const isActive = index === activeIndex;
              return (
                <article
                  key={station.id}
                  className="journey-card"
                  role="tabpanel"
                  id={`scene-panel-${station.id}`}
                  aria-labelledby={`scene-tab-${station.id}`}
                  hidden={!isActive}
                >
                  <p className="journey-card-meta">
                    <span className="journey-card-step">{station.id}</span>
                    <span className="journey-card-total">/ {String(total).padStart(2, '0')}</span>
                    <span className="journey-card-rule" aria-hidden="true" />
                    <span className="journey-card-name">{station.name}</span>
                  </p>

                  <h3 className="t-h3">{station.title}</h3>
                  <p className="journey-card-text">{station.text}</p>

                  <figure className="journey-figure">
                    <div className="journey-figure-grid" aria-hidden="true" />
                    {/* Trois temps centrés dans le cadre : entrée, ce qu'on en
                        fait, ce qui en sort. Le dernier porte la couleur. */}
                    <ol className="journey-flow">
                      <li className="journey-flow-step">
                        <JourneyArt id={station.id} stage="input" />
                        <p className="journey-flow-label">{station.figure.input}</p>
                      </li>
                      <li className="journey-flow-arrow" aria-hidden="true">→</li>
                      <li className="journey-flow-step">
                        <JourneyArt id={station.id} stage="process" />
                        <p className="journey-flow-label">{station.figure.process}</p>
                      </li>
                      <li className="journey-flow-arrow" aria-hidden="true">→</li>
                      <li className="journey-flow-step is-result">
                        <JourneyArt id={station.id} stage="output" />
                        <p className="journey-flow-label">{station.figure.output}</p>
                      </li>
                    </ol>
                    <figcaption className="journey-figure-tag">FIG. {station.id}</figcaption>
                  </figure>

                  <Link href={stationHrefs[index]} className="journey-card-link">
                    {content.solutionLink} <span aria-hidden="true">→</span>
                  </Link>
                </article>
              );
            })}
          </div>
        </div>

        {/* --- Mobile et tablette : liste repliée --- */}
        <ol className="journey-stack">
          {stations.map((station, index) => {
            const isOpen = index === openIndex;
            return (
              <li key={station.id} className={`journey-stack-item${isOpen ? ' is-open' : ''}`}>
                <button
                  type="button"
                  className="journey-stack-head"
                  aria-expanded={isOpen}
                  aria-controls={`scene-mobile-panel-${station.id}`}
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                >
                  <span className="journey-rail-num">{station.id}</span>
                  <span className="journey-rail-name">{station.name}</span>
                  <span className="journey-stack-sign" aria-hidden="true">{isOpen ? '−' : '+'}</span>
                </button>
                <div
                  id={`scene-mobile-panel-${station.id}`}
                  className="journey-stack-body"
                  hidden={!isOpen}
                >
                  <h3 className="t-h3">{station.title}</h3>
                  <p className="journey-stack-text">{station.text}</p>
                  <Link href={stationHrefs[index]} className="journey-card-link">
                    {content.solutionLink} <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      {/* --- Bande de conclusion : une phrase, un appel, hauteur minimale.
          Un <div> plutôt qu'un <aside> : sans titre, un repère complémentaire
          resterait sans nom accessible. --- */}
      <div className="journey-cta">
        <div className="wrap journey-cta-grid">
          <p className="journey-cta-text">{content.conclusion.text}</p>
          <Link href={assessmentHref} className="journey-cta-button">
            {content.conclusion.cta} <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
