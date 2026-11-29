/**
 * analyze-scene.tsx — Écran du domaine 03 « Analyser et comprendre ».
 * A/B testing (deux distributions et l'effet causal), poids des facteurs sur la variation,
 * puis régression : une droite de tendance ressort d'un nuage de points. Les textes, y
 * compris leurs valeurs, viennent du fichier fourni par le fondateur.
 */
import type { AnalyzeScene as Labels } from '@/content/types';
import { Screen } from '../screen';
import { Chip, Panel, at, traceLength } from '../screen-parts';

/** Les deux courbes de distribution, dans le repère du panneau A/B testing. */
const curveA = 'M40 165C85 165 105 85 145 85S205 165 250 165';
const curveB = 'M110 165C155 165 175 70 215 70S275 165 320 165';
/** Droite de tendance de la régression, dans le repère du panneau du bas. */
const trendLine = { x1: 72, y1: 396, x2: 784, y2: 306 };

/** Points qui suivent la tendance, dans le repère du panneau de régression. */
const trendPoints = [
  [96, 392], [128, 380], [160, 386], [192, 366], [224, 372], [256, 352], [288, 358], [320, 344], [352, 330],
  [384, 336], [416, 316], [448, 322], [480, 304], [512, 310], [544, 296], [576, 302], [608, 288], [640, 280],
];
/** Points épars : variations fortuites. */
const noisePoints = [[112, 336], [176, 318], [272, 396], [400, 372], [496, 354]];
/** Poids des facteurs : largeur de la barre (sur 367) et couleur. */
const factorBars = [{ w: 294, tone: 'f-accent' }, { w: 110, tone: 'f-muted' }, { w: 55, tone: 'f-control' }];

export function AnalyzeScene({ labels }: { labels: Labels }) {
  return (
    <Screen description={labels.description} title={labels.title} status={labels.status} meta={labels.meta} active={1}>
      {/* A/B testing */}
      <Panel x={0} y={0} w={400} h={225} title={labels.abTitle} sub={labels.abSubtitle} />
      <Chip x={254} y={10} w={132} tone="ok">{labels.abBadge}</Chip>
      <line className="k-line k-thin k-dash" x1="24" y1="165" x2="376" y2="165" />
      <path className="f-muted s-fade" d={`${curveA}Z`} style={{ ...at(1), fillOpacity: 0.18 }} />
      <path className="k-muted s-draw" d={curveA} style={at(1, traceLength(curveA))} />
      <path className="f-accent s-fade" d={`${curveB}Z`} style={{ ...at(1.5), fillOpacity: 0.18 }} />
      <path className="k-accent s-draw" d={curveB} style={at(1.5, traceLength(curveB))} />
      <g className="s-fade" style={at(3)}>
        <line className="k-line k-dash" x1="145" y1="85" x2="145" y2="165" />
        <line className="k-line k-dash" x1="215" y1="70" x2="215" y2="165" />
        <path className="k-muted k-thin" d="M150 128H206M200 124l6 4-6 4" />
        <text className="sv-sub" x="180" y="118" textAnchor="middle" style={{ fill: 'var(--color-ink)' }}>{labels.causal}</text>
      </g>
      <rect className="f-muted" x="24" y="190" width="10" height="10" rx="2" />
      <text className="sv-sub" x="40" y="199">{labels.processA}</text>
      <rect className="f-accent" x="128" y="190" width="10" height="10" rx="2" />
      <text className="sv-sub" x="144" y="199">{labels.processB}</text>

      {/* Facteurs */}
      <Panel x={415} y={0} w={395} h={225} title={labels.factorsTitle} sub={labels.factorsSubtitle} />
      {labels.factors.map(([name, value], index) => (
        <g key={name}>
          <text className="sv-text" x="429" y={84 + index * 48}>{name}</text>
          <text className="sv-sub" x="796" y={84 + index * 48} textAnchor="end" style={index === 0 ? { fill: 'var(--color-accent)' } : undefined}>{value}</text>
          <rect className="f-line" x="429" y={94 + index * 48} width="367" height="6" rx="3" />
          <rect className={`${factorBars[index].tone} s-grow`} x="429" y={94 + index * 48} width={factorBars[index].w} height="6" rx="3" style={at(2 + index * 0.3)} />
        </g>
      ))}

      {/* Régression */}
      <Panel x={0} y={240} w={810} h={216} title={labels.modelTitle} sub={labels.modelSubtitle} />
      <Chip x={654} y={250} w={142}>{labels.modelBadge}</Chip>
      <path className="k-line" d="M64 296V428H790" />
      <text className="sv-sub" transform="rotate(-90 40 362)" x="40" y="362" textAnchor="middle">{labels.axisY}</text>
      <text className="sv-sub" x="427" y="448" textAnchor="middle">{labels.axisX}</text>
      {noisePoints.map(([x, y], index) => (
        <circle key={x} className="f-muted s-pop" cx={x} cy={y} r="3" style={{ ...at(0.2 + index * 0.15), fillOpacity: 0.7 }} />
      ))}
      {trendPoints.map(([x, y], index) => (
        <circle key={x} className="f-accent s-pop" cx={x} cy={y} r="3.5" style={at(0.6 + index * 0.08)} />
      ))}
      <polygon className="f-accent s-fade" points="72,380 784,290 784,322 72,410" style={{ ...at(4.5), fillOpacity: 0.14 }} />
      <line className="k-accent s-draw" {...trendLine} style={at(4, Math.hypot(trendLine.x2 - trendLine.x1, trendLine.y2 - trendLine.y1))} />
      <g className="s-rise" style={at(5.5)}>
        <rect className="sv-card" x="600" y="340" width="184" height="64" rx="6" />
        <text className="sv-text sv-strong" x="614" y="361">{labels.trendTitle}</text>
        <text className="sv-sub" x="614" y="377">{labels.trendLine}</text>
        <text className="sv-sub" x="614" y="393">{labels.trendValue}</text>
      </g>
    </Screen>
  );
}
