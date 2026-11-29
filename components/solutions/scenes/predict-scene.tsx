/**
 * predict-scene.tsx — Écran du domaine 04 « Prévoir et anticiper ».
 * Une série historique avec une anomalie repérée, prolongée au-delà d'« aujourd'hui » par une
 * prévision, sa zone d'incertitude et trois scénarios ; à droite, la chaîne historique, modèle,
 * prévision. Aucun chiffre (règle E4).
 */
import type { PredictScene as Labels } from '@/content/types';
import { Screen } from '../screen';
import { Panel, at, flow, traceLength } from '../screen-parts';

/** Série historique, avec un pic isolé en x = 192 (l'anomalie). */
const history = 'M24 250L48 240L72 262L96 230L120 246L144 214L168 236L192 118L216 226L240 204L264 212L288 186L300 190';
/** Prévision centrale et zone d'incertitude, qui s'élargit avec l'horizon. */
const central = 'M300 190L340 182L380 170L420 164L460 148L500 136L566 118';
const band = 'M300 190L430 140L566 90L566 150L430 186Z';

export function PredictScene({ labels }: { labels: Labels }) {
  return (
    <Screen description={labels.description} title={labels.title} status={labels.status} active={1}>
      <Panel x={0} y={0} w={590} h={456} title={labels.chartTitle} />
      {[110, 190, 270].map((y) => <line key={y} className="k-line k-thin k-dash" x1="24" y1={y} x2="566" y2={y} />)}
      <line className="k-line" x1="24" y1="384" x2="566" y2="384" />

      {/* Historique, puis anomalie */}
      <path className="k-muted s-draw" d={history} style={at(0.5, traceLength(history))} />
      <g className="s-pop" style={at(3)}>
        <circle className="f-err" cx="192" cy="118" r="5.5" />
      </g>
      <circle className="k-err s-pulse" cx="192" cy="118" r="11" style={at(3)} />
      <g className="s-fade" style={at(3.4)}>
        <text className="sv-sub f-err" x="208" y="104" style={{ fill: 'var(--color-error)' }}>{labels.anomaly}</text>
      </g>

      {/* Aujourd'hui, puis la zone d'incertitude et les scénarios */}
      <g className="s-fade" style={at(2)}>
        <line className="k-line k-dash" x1="300" y1="62" x2="300" y2="384" />
        <text className="sv-sub" x="300" y="54" textAnchor="middle">{labels.today}</text>
      </g>
      <path className="f-accent s-fade" d={band} style={{ ...at(4.5), fillOpacity: 0.14 }} />
      <path className="k-accent s-draw" d="M300 190L430 140L566 84" style={at(5, traceLength('M300 190L430 140L566 84'))} />
      <path className="k-ink-line s-draw" d={central} style={at(5.4, traceLength(central))} />
      <path className="k-muted s-draw" d="M300 190L430 186L566 160" style={at(5.8, traceLength('M300 190L430 186L566 160'))} />
      <g className="s-fade" style={at(6.6)}>
        <path className="k-ok" d="M318 86l12-8M330 78l-9 .5M330 78l-.5 9" />
        <text className="sv-sub" x="342" y="86" style={{ fill: 'var(--color-ink)' }}>{labels.trend}</text>
      </g>

      {/* Légendes de l'axe */}
      <text className="sv-sub" x="162" y="410" textAnchor="middle">{labels.history}</text>
      <text className="sv-sub s-fade" x="433" y="410" textAnchor="middle" style={at(4.5)}>{labels.forecast}</text>

      {/* Scénarios et chaîne de traitement */}
      <Panel x={610} y={0} w={200} h={456} title={labels.scenariosTitle} />
      {[
        { tone: 'k-accent', label: labels.scenarios[0] },
        { tone: 'k-ink-line', label: labels.scenarios[1] },
        { tone: 'k-muted', label: labels.scenarios[2] },
      ].map((row, index) => (
        <g key={row.label} className="s-fade" style={at(5 + index * 0.4)}>
          <line className={row.tone} x1="624" y1={56 + index * 34} x2="650" y2={56 + index * 34} />
          <text className="sv-sub" x="660" y={60 + index * 34} style={{ fill: 'var(--color-ink)' }}>{row.label}</text>
        </g>
      ))}
      <g className="s-fade" style={at(6.2)}>
        <rect className="f-tint" x="624" y="168" width="26" height="14" rx="3" />
        <text className="sv-sub" x="660" y="179">{labels.band}</text>
      </g>
      {labels.flow.map((step, index) => (
        <g key={step}>
          <g className="s-rise" style={at(1 + index * 0.6)}>
            <rect className="sv-card" x="624" y={262 + index * 62} width="172" height="40" rx="6" />
            <text className="sv-text" x="710" y={287 + index * 62} textAnchor="middle">{step}</text>
          </g>
          {index < 2 && (
            <g>
              <path className="k-line" d={`M710 ${302 + index * 62}v22`} />
              <circle className="f-accent s-flow" cx="710" cy={302 + index * 62} r="3" style={flow(index * 0.8, 0, 22)} />
            </g>
          )}
        </g>
      ))}
    </Screen>
  );
}
