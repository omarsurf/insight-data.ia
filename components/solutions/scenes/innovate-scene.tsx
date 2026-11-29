/**
 * innovate-scene.tsx — Écran du domaine 06 « Innover avec l'intelligence artificielle ».
 * Les deux usages du texte de la page : la vision par ordinateur (pièces repérées, défaut
 * détecté) et la recherche dans les documents (passage retrouvé, source). En bas, la chaîne
 * données, modèle, validation humaine, résultat, avec un niveau de confiance. Aucun chiffre (règle E4).
 */
import type { InnovateScene as Labels } from '@/content/types';
import { Screen } from '../screen';
import { Chip, Lines, Panel, at, flow } from '../screen-parts';

/** Gauche des trois pièces (84 × 110) sur le convoyeur ; la deuxième porte le défaut. */
const partLefts = [44, 150, 256];
/** Gauche des quatre étapes de la chaîne (largeur 170). */
const stepLefts = [14, 218, 422, 626];
/** Largeur des lignes du document, pour qu'elles ne se ressemblent pas toutes. */
const lineWidths = [190, 160, 200, 180, 120, 190, 150];

export function InnovateScene({ labels }: { labels: Labels }) {
  return (
    <Screen description={labels.description} title={labels.title} status={labels.status} active={2}>
      {/* Vision par ordinateur */}
      <Panel x={0} y={0} w={400} h={330} title={labels.visionTitle} />
      <rect className="f-canvas" x="14" y="48" width="372" height="268" rx="4" style={{ stroke: 'var(--color-line)' }} />
      <line className="k-line" x1="14" y1="248" x2="386" y2="248" />
      {partLefts.map((left, index) => (
        <g key={left}>
          <g className="s-rise" style={at(0.4 + index * 0.4)}>
            <rect className="sv-card" x={left} y="128" width="84" height="110" rx="8" />
            <circle className="k-line" cx={left + 42} cy="183" r="22" />
            {index === 1 && <path className="k-err" d="M190 168l9 14-8 8 10 16" />}
          </g>
          {/* Périmètre d'un rectangle aux coins arrondis : 2 × (largeur + hauteur) − 8 × rayon, plus la circonférence des quatre quarts de cercle des coins (2π × rayon). */}
          <rect className={`${index === 1 ? 'k-err' : 'k-accent'} k-thin s-draw`} x={left - 6} y="122" width="96" height="122" rx="4" style={at(2 + index * 0.6, 2 * (96 + 122) - 8 * 4 + 2 * Math.PI * 4)} />
          <g className="s-fade" style={at(2.8 + index * 0.6)}>
            <Chip x={left - 6} y={98} w={index === 1 ? 62 : 56} tone={index === 1 ? 'err' : 'accent'}>{index === 1 ? labels.defect : labels.part}</Chip>
          </g>
        </g>
      ))}
      <rect className="f-accent s-flow" x="20" y="56" width="2" height="190" style={{ ...flow(0, 340, 0), fillOpacity: 0.6 }} />

      {/* Recherche dans les documents */}
      <Panel x={415} y={0} w={395} h={330} title={labels.documentsTitle} />
      <g className="s-rise" style={at(0.6)}>
        <rect className="sv-card" x="429" y="48" width="230" height="30" rx="15" />
        <text className="sv-sub" x="446" y="67" style={{ fill: 'var(--color-ink)' }}>{labels.question}</text>
      </g>
      <rect className="f-canvas" x="429" y="94" width="210" height="208" rx="4" style={{ stroke: 'var(--color-line)' }} />
      {lineWidths.map((width, index) => (
        <rect key={index} className="f-line" x="445" y={112 + index * 26} width={width - 20} height="6" rx="3" />
      ))}
      <rect className="f-accent s-fade" x="439" y="158" width="190" height="46" rx="4" style={{ ...at(2.4), fillOpacity: 0.18 }} />
      <path className="k-accent k-thin s-draw" d="M639 181H655" style={at(3.2, 655 - 639)} />
      <g className="s-rise" style={at(3.6)}>
        <rect className="sv-card" x="655" y="140" width="141" height="82" rx="6" style={{ stroke: 'var(--color-accent)' }} />
        <Lines className="sv-text" x={668} y={163} max={17}>{labels.answer}</Lines>
        <Chip x={668} y={192} w={72}>{labels.source}</Chip>
      </g>

      {/* Chaîne : données, modèle, validation humaine, résultat */}
      <rect className="sv-panel" x="0" y="345" width="810" height="111" rx="6" />
      {stepLefts.map((left, index) => (
        <g key={left}>
          <g className="s-rise" style={at(1 + index * 0.5)}>
            <rect className="sv-card" x={left} y="360" width="170" height="40" rx="6" />
            <text className="sv-text sv-strong" x={left + 85} y="385" textAnchor="middle">{labels.flow[index]}</text>
          </g>
          {index < 3 && (
            <g>
              <path className="k-line" d={`M${left + 170} 380h34`} />
              <circle className="f-accent s-flow" cx={left + 170} cy="380" r="3" style={flow(index * 0.7, 34, 0)} />
            </g>
          )}
        </g>
      ))}
      <g className="s-fade" style={at(4)}>
        <text className="sv-sub" x="218" y="424">{labels.confidence}</text>
        <rect className="f-line" x="218" y="433" width="170" height="8" rx="4" />
        <rect className="f-accent s-grow" x="218" y="433" width="140" height="8" rx="4" style={at(4.2)} />
      </g>
      <g className="s-pop" style={at(6.2)}>
        <rect className="f-accent" x="447" y="418" width="120" height="26" rx="13" />
        <text className="sv-sub f-canvas" x="507" y="435" textAnchor="middle" style={{ fontWeight: 700 }}>{labels.validate}</text>
      </g>
      <g className="s-fade" style={at(7.4)}>
        <circle className="f-ok" cx="711" cy="430" r="11" />
        <path className="k-check" d="M705 430l4 4 7-9" />
      </g>
    </Screen>
  );
}
