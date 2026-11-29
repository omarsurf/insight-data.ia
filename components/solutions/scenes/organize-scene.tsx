/**
 * organize-scene.tsx — Écran du domaine 01 « Organiser et connecter les données ».
 * Quatre sources se déversent dans un pipeline (collecte, nettoyage, transformation) qui
 * alimente une base commune historisée, avec un indicateur de qualité et un état de
 * synchronisation. Aucun chiffre (règle E4).
 */
import type { OrganizeScene as Labels } from '@/content/types';
import { Screen } from '../screen';
import { Chip, Panel, at, flow } from '../screen-parts';

/** Haut des quatre cartes de sources (hauteur 90), et le centre de chacune. */
const sourceTops = [44, 146, 248, 350];
/** Haut des trois étapes du pipeline (hauteur 74). */
const stepTops = [58, 168, 278];

/** Icône d'une source dans une boîte de 24 × 24 : modules, tableur, logiciel, base de données. */
function SourceIcon({ index }: { index: number }) {
  if (index === 0) {
    return (
      <g className="k-icon">
        <rect x="2" y="2" width="8" height="8" rx="1.5" /><rect x="14" y="2" width="8" height="8" rx="1.5" />
        <rect x="2" y="14" width="8" height="8" rx="1.5" /><rect x="14" y="14" width="8" height="8" rx="1.5" />
      </g>
    );
  }
  if (index === 1) {
    return <g className="k-icon"><rect x="2" y="3" width="20" height="18" rx="2" /><path d="M2 9h20M2 15h20M9 3v18" /></g>;
  }
  if (index === 2) {
    return <g className="k-icon"><rect x="2" y="3" width="20" height="18" rx="2" /><path d="M2 8h20" /></g>;
  }
  return (
    <g className="k-icon">
      <ellipse cx="12" cy="5" rx="8" ry="3" />
      <path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" />
    </g>
  );
}

/** Une couche de la base : disque du dessus et flanc, centrés sur x = 705. */
function Layer({ y, className }: { y: number; className: string }) {
  return (
    <g>
      <path className={className} d={`M635 ${y}v28a70 16 0 0 0 140 0v-28`} />
      <ellipse className={className} cx="705" cy={y} rx="70" ry="16" />
    </g>
  );
}

export function OrganizeScene({ labels }: { labels: Labels }) {
  return (
    <Screen description={labels.description} title={labels.title} status={labels.status} active={0}>
      {/* Sources */}
      <Panel x={0} y={0} w={210} h={456} title={labels.sourcesTitle} />
      {sourceTops.map((top, index) => (
        <g key={top}>
          <g className="s-rise" style={at(index * 0.35)}>
            <rect className="sv-card" x="14" y={top} width="182" height="90" rx="6" />
            <g transform={`translate(28 ${top + 33})`}><SourceIcon index={index} /></g>
            <text className="sv-text" x="64" y={top + 50}>{labels.sources[index]}</text>
            <circle className="f-ok s-pulse" cx="180" cy={top + 14} r="3.5" style={at(index * 0.4)} />
          </g>
          {/* Lien vers le pipeline, et le point de donnée qui le parcourt. */}
          <path className="k-line s-draw" d={`M196 ${top + 45}L258 95`} style={at(index * 0.35 + 0.6, Math.hypot(258 - 196, 95 - (top + 45)))} />
          <circle className="f-accent s-flow" cx="196" cy={top + 45} r="3.5" style={flow(index * 0.7 + 1.5, 62, 50 - top)} />
        </g>
      ))}

      {/* Pipeline */}
      <Panel x={250} y={0} w={310} h={456} title={labels.pipelineTitle} />
      {stepTops.map((top, index) => (
        <g key={top}>
          <g className="s-rise" style={at(1.2 + index * 0.5)}>
            <rect className="sv-card" x="264" y={top} width="282" height="74" rx="6" />
            <text className="sv-title" x="318" y={top + 42}>{labels.steps[index]}</text>
            <rect className="f-line" x="446" y={top + 34} width="84" height="6" rx="3" />
            <rect className="f-accent s-grow" x="446" y={top + 34} width="84" height="6" rx="3" style={at(3 + index * 1.6)} />
          </g>
          {/* État de l'étape : en attente, en cours, puis terminée. */}
          <circle className="k-muted s-out" cx="292" cy={top + 37} r="9" style={at(3 + index * 1.6)} />
          <g className="s-mid" style={at(3 + index * 1.6)}><circle className="f-accent s-pulse" cx="292" cy={top + 37} r="9" /></g>
          <g className="s-done" style={at(3 + index * 1.6)}>
            <circle className="f-ok" cx="292" cy={top + 37} r="9" />
            <path className="k-check" d={`M287 ${top + 37}l4 4 6-8`} />
          </g>
          {index < 2 && <path className="k-line" d={`M405 ${top + 74}v${stepTops[index + 1] - top - 74}`} />}
        </g>
      ))}
      <path className="k-line s-draw" d="M546 315L614 190" style={at(5, Math.hypot(614 - 546, 190 - 315))} />
      <circle className="f-accent s-flow" cx="546" cy="315" r="3.5" style={flow(6, 68, -125)} />
      <text className="sv-sub" x="264" y="392">{labels.quality}</text>
      <rect className="f-line" x="264" y="402" width="282" height="8" rx="4" />
      <rect className="f-ok s-grow" x="264" y="402" width="282" height="8" rx="4" style={at(5.5)} />

      {/* Base commune */}
      <Panel x={600} y={0} w={210} h={456} title={labels.warehouseTitle} />
      <g className="s-rise" style={at(5.2)}><Layer y={120} className="sv-card" /></g>
      <g className="s-rise" style={at(5.8)}><Layer y={172} className="sv-card" /></g>
      <g className="s-rise" style={at(6.4)}><Layer y={224} className="sv-card" /></g>
      <text className="sv-sub s-fade" x="705" y="300" textAnchor="middle" style={at(7)}>{labels.history}</text>
      <text className="sv-sub" x="614" y="372">{labels.sync}</text>
      <g className="s-fade" style={at(7.4)}>
        <Chip x={614} y={382} w={96} tone="ok">{labels.synced}</Chip>
      </g>
    </Screen>
  );
}
