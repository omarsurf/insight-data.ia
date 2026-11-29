/**
 * automate-scene.tsx — Écran du domaine 05 « Automatiser et intégrer ».
 * Un workflow se déclenche, puis ses étapes passent d'« en attente » à « en cours » et
 * « terminé » ; des applications sont reliées par API ; le journal des tâches suit la même
 * progression. Aucun chiffre (règle E4).
 */
import type { AutomateScene as Labels } from '@/content/types';
import { Screen } from '../screen';
import { Chip, Panel, at, flow } from '../screen-parts';

/** Gauche des cinq nœuds du workflow (largeur 130) : le déclencheur, puis quatre étapes. */
const nodeLefts = [14, 177, 340, 503, 666];
/** Retard de chaque étape : même rythme pour le workflow et le journal des tâches. */
const stepAt = [1.5, 3.2, 4.9, 6.6];
/** Coin haut-gauche des quatre applications (170 × 66), autour du pavé API centré en (200, 345). */
const appBoxes = [{ x: 14, y: 240 }, { x: 216, y: 240 }, { x: 14, y: 372 }, { x: 216, y: 372 }];
/** Lien de chaque application vers le pavé API : départ (bord de la tuile) puis arrivée. */
const appLinks = [[99, 306, 178, 345], [301, 306, 222, 345], [99, 372, 178, 345], [301, 372, 222, 345]];

/** Les trois états d'une étape au même endroit : en attente, en cours, terminée. */
function StepState({ x, y, delay, labels }: { x: number; y: number; delay: number; labels: Labels }) {
  return (
    <g>
      <g className="s-out" style={at(delay)}>
        <circle className="k-muted" cx={x} cy={y} r="6" />
        <text className="sv-sub" x={x + 14} y={y + 4}>{labels.waiting}</text>
      </g>
      <g className="s-mid" style={at(delay)}>
        <circle className="f-accent s-pulse" cx={x} cy={y} r="6" />
        <text className="sv-sub f-accent" x={x + 14} y={y + 4}>{labels.running}</text>
      </g>
      <g className="s-done" style={at(delay)}>
        <circle className="f-ok" cx={x} cy={y} r="6" />
        <path className="k-check" d={`M${x - 3} ${y}l2.5 2.5 4-5`} style={{ strokeWidth: 1.6 }} />
        <text className="sv-sub f-ok" x={x + 14} y={y + 4}>{labels.done}</text>
      </g>
    </g>
  );
}

export function AutomateScene({ labels }: { labels: Labels }) {
  const nodes = [labels.trigger, ...labels.steps];
  return (
    <Screen description={labels.description} title={labels.title} status={labels.status} active={0}>
      {/* Workflow */}
      <Panel x={0} y={0} w={810} h={190} title={labels.workflowTitle} />
      {nodeLefts.map((left, index) => (
        <g key={left}>
          <g className="s-rise" style={at(index * 0.3)}>
            <rect className={index === 0 ? 'sv-card f-tint' : 'sv-card'} x={left} y="56" width="130" height="72" rx="6" style={index === 0 ? { stroke: 'var(--color-accent)' } : undefined} />
            <text className="sv-text sv-strong" x={left + 65} y="98" textAnchor="middle">{nodes[index]}</text>
          </g>
          {index > 0 && <StepState x={left + 18} y={152} delay={stepAt[index - 1]} labels={labels} />}
          {index < 4 && (
            <g>
              <path className="k-line s-draw" d={`M${left + 130} 92H${nodeLefts[index + 1]}`} style={at(0.8 + index * 0.4, Math.abs(nodeLefts[index + 1] - (left + 130)))} />
              <circle className="f-accent s-flow" cx={left + 130} cy="92" r="3.5" style={flow(index * 0.5, 33, 0)} />
            </g>
          )}
        </g>
      ))}

      {/* Applications reliées par API */}
      <Panel x={0} y={205} w={400} h={251} title={labels.appsTitle} />
      <g className="s-fade" style={at(7.4)}><Chip x={290} y={212} w={96} tone="ok">{labels.synced}</Chip></g>
      {appBoxes.map((box, index) => {
        const [x1, y1, x2, y2] = appLinks[index];
        return (
          <g key={index}>
            <path className="k-line s-draw" d={`M${x1} ${y1}L${x2} ${y2}`} style={at(1 + index * 0.4, Math.hypot(x2 - x1, y2 - y1))} />
            <g className="s-rise" style={at(0.8 + index * 0.35)}>
              <rect className="sv-card" x={box.x} y={box.y} width="170" height="66" rx="6" />
              <text className="sv-text" x={box.x + 85} y={box.y + 38} textAnchor="middle">{labels.apps[index]}</text>
            </g>
            <circle className="f-accent s-flow" cx={x1} cy={y1} r="3.5" style={flow(index * 0.8, x2 - x1, y2 - y1)} />
          </g>
        );
      })}
      <g className="s-pop" style={at(1.6)}>
        <rect className="f-tint" x="178" y="334" width="44" height="22" rx="11" style={{ stroke: 'var(--color-accent)' }} />
        <text className="sv-sub f-accent" x="200" y="349" textAnchor="middle">{labels.api}</text>
      </g>

      {/* Journal des tâches */}
      <Panel x={415} y={205} w={395} h={251} title={labels.tasksTitle} />
      {labels.tasks.map((task, index) => (
        <g key={task}>
          <g className="s-rise" style={at(1 + index * 0.3)}>
            <rect className="sv-card" x="429" y={244 + index * 52} width="367" height="42" rx="6" />
            <text className="sv-text" x="445" y={269 + index * 52}>{task}</text>
          </g>
          <StepState x={690} y={265 + index * 52} delay={stepAt[index]} labels={labels} />
        </g>
      ))}
    </Screen>
  );
}
