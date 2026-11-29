/**
 * visualize-scene.tsx — Écran du domaine 02 « Visualiser et piloter la performance ».
 * Un tableau de bord : filtres, quatre indicateurs avec leur courbe et leur variation, une
 * comparaison de deux périodes et des alertes. Aucun chiffre (règle E4).
 */
import type { VisualizeScene as Labels } from '@/content/types';
import { Screen } from '../screen';
import { Panel, at, traceLength } from '../screen-parts';

/** Filtres : position et largeur de chaque pastille. */
const filterBoxes = [{ x: 0, w: 104 }, { x: 116, w: 88 }, { x: 216, w: 112 }];
/** Gauche des quatre cartes d'indicateurs (largeur 190). */
const kpiLefts = [0, 207, 414, 620];
/** Courbe de chaque indicateur (dans une boîte de 162 × 38) et sa variation : hausse, baisse ou stable. */
const kpiCurves = [
  { path: 'M0 34L22 28L44 31L66 20L88 22L110 12L132 14L162 4', trend: 'up-ok' },
  { path: 'M0 24L22 26L44 18L66 22L88 14L110 16L132 8L162 6', trend: 'up-err' },
  { path: 'M0 20L22 22L44 18L66 21L88 19L110 22L132 20L162 21', trend: 'flat' },
  { path: 'M0 6L22 10L44 8L66 16L88 14L110 24L132 22L162 34', trend: 'down-err' },
] as const;
/** Les deux périodes comparées : mêmes abscisses, la période en cours finit plus haut (y plus petit). */
const previous = 'M20 170L60 160L100 168L140 150L180 155L220 140L260 148L300 135L340 140L380 128L420 132L460 125L500 130';
const current = 'M20 165L60 150L100 160L140 135L180 140L220 118L260 125L300 100L340 108L380 88L420 95L460 80L500 70';

/** Flèche de variation : triangle vers le haut ou le bas, ou trait pour un indicateur stable. */
function Trend({ kind, x, y }: { kind: string; x: number; y: number }) {
  if (kind === 'flat') return <rect className="f-muted" x={x} y={y + 5} width="12" height="3" rx="1.5" />;
  const up = kind.startsWith('up');
  const tone = kind.endsWith('ok') ? 'f-ok' : 'f-err';
  return <path className={tone} d={up ? `M${x} ${y + 10}l6-10 6 10z` : `M${x} ${y}l6 10 6-10z`} />;
}

export function VisualizeScene({ labels }: { labels: Labels }) {
  return (
    <Screen description={labels.description} title={labels.title} status={labels.status} active={1}>
      {/* Filtres */}
      {filterBoxes.map((box, index) => (
        <g key={box.x} className="s-fade" style={at(index * 0.3)}>
          <rect className="sv-card" x={box.x} y="0" width={box.w} height="28" rx="14" />
          <text className="sv-text" x={box.x + 14} y="18">{labels.filters[index]}</text>
          <path className="k-muted k-thin" d={`M${box.x + box.w - 22} 12l4 4 4-4`} />
        </g>
      ))}

      {/* Indicateurs */}
      {kpiLefts.map((left, index) => (
        <g key={left} className="s-rise" style={at(0.8 + index * 0.35)}>
          <rect className="sv-panel" x={left} y="44" width="190" height="110" rx="6" />
          <text className="sv-sub" x={left + 14} y="68">{labels.kpis[index]}</text>
          <Trend kind={kpiCurves[index].trend} x={left + 164} y={58} />
          <rect className="f-ink" x={left + 14} y="78" width="58" height="12" rx="3" />
          <g transform={`translate(${left + 14} 100)`}>
            <path className={`${kpiCurves[index].trend.endsWith('err') ? 'k-err' : kpiCurves[index].trend === 'flat' ? 'k-muted' : 'k-ok'} s-draw`} d={kpiCurves[index].path} style={at(1.4 + index * 0.35, traceLength(kpiCurves[index].path))} />
          </g>
        </g>
      ))}

      {/* Comparaison de deux périodes : le graphique est dessiné dans le repère du panneau (origine en haut à gauche). */}
      <Panel x={0} y={170} w={520} h={286} title={labels.chartTitle} />
      <g transform="translate(0 170)">
        {[100, 150, 200].map((y) => <line key={y} className="k-line k-thin k-dash" x1="20" y1={y} x2="500" y2={y} />)}
        <line className="k-line" x1="20" y1="232" x2="500" y2="232" />
        <g className="s-fade" style={at(2.4)}>
          <line className="k-muted k-dash" x1="222" y1="20" x2="246" y2="20" />
          <text className="sv-sub" x="254" y="24">{labels.previous}</text>
          <line className="k-accent" x1="382" y1="20" x2="406" y2="20" />
          <text className="sv-sub" x="414" y="24">{labels.current}</text>
        </g>
        <path className="f-tint s-fade" d={`${current}L500 232L20 232Z`} style={at(4)} />
        <path className="k-muted k-dash s-fade" d={previous} style={at(2.4)} />
        <path className="k-accent s-draw" d={current} style={at(3, traceLength(current))} />
        <circle className="f-accent s-pop" cx="500" cy="70" r="5" style={at(5.2)} />
      </g>

      {/* Alertes */}
      <Panel x={540} y={170} w={270} h={286} title={labels.alertsTitle} />
      {[0, 1, 2].map((index) => (
        <g key={index} className="s-rise" style={at(5.5 + index * 0.8)}>
          <rect className="sv-card" x="554" y={214 + index * 70} width="242" height="58" rx="6" />
          <circle className="f-err" cx="576" cy={243 + index * 70} r="5" />
          {index === 0 && <circle className="k-err s-pulse" cx="576" cy="243" r="9" />}
          <text className="sv-text" x="596" y={247 + index * 70}>{labels.alerts[index]}</text>
        </g>
      ))}
    </Screen>
  );
}
