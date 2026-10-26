/**
 * journey-figure.tsx — Les six figures narratives du parcours.
 *
 * Chaque figure se lit en trois temps : entrée → transformation → résultat.
 * Les deux premiers temps sont tracés en gris (g-aux / g-point), le troisième
 * en couleur de marque (g-main / g-node / g-band). Cette grammaire constante
 * rend les six comparables et le résultat immédiatement repérable.
 *
 * Les libellés ne sont pas dans le SVG mais en HTML, posés sous chaque temps :
 * du texte SVG se mettrait à l'échelle avec le dessin et deviendrait illisible
 * sur petite fenêtre. En HTML, il garde sa taille, ses jetons et sa traduction.
 *
 * Règle E4 du design system : aucune valeur chiffrée, aucune unité sur les
 * axes. Les dessins sont schématiques — formes et relations, jamais de donnée
 * inventée. Règle E2 : la transformation décrit une activité, jamais un gain
 * promis (« mesure du gain », pas « gain obtenu »).
 *
 * Repère commun : viewBox 100 × 76.
 */
import type { ReactNode } from 'react';
import type { SolutionId } from '@/lib/solutions';

/** Les trois temps du récit d'une étape. */
interface FigureStages {
  input: ReactNode;
  process: ReactNode;
  output: ReactNode;
}

const stages: Record<SolutionId, FigureStages> = {
  // 01 CONNECTER — fichiers épars → convergence → une table unique.
  '01': {
    input: (
      <>
        <rect className="g-aux" x="6" y="8" width="30" height="15" rx="2" />
        <rect className="g-aux" x="50" y="15" width="30" height="15" rx="2" />
        <rect className="g-aux" x="12" y="37" width="30" height="15" rx="2" />
        <rect className="g-aux" x="56" y="47" width="30" height="15" rx="2" />
      </>
    ),
    process: (
      <>
        <path className="g-main" d="M8 12C38 12 48 38 74 38" />
        <path className="g-main" d="M8 29C38 29 52 38 74 38" />
        <path className="g-main" d="M8 47C38 47 52 38 74 38" />
        <path className="g-main" d="M8 64C38 64 48 38 74 38" />
        <circle className="g-node" cx="76" cy="38" r="4" />
      </>
    ),
    output: (
      <>
        <rect className="g-node-open" x="10" y="14" width="80" height="48" rx="2" />
        <rect className="g-band" x="10" y="14" width="80" height="14" />
        <path className="g-aux" d="M10 28H90M10 45H90M37 28V62M64 28V62" />
      </>
    ),
  },

  // 02 VISUALISER — lignes brutes → agrégation → seuil franchi, visible.
  '02': {
    input: (
      <path className="g-aux" d="M8 10H88M8 23H72M8 36H88M8 49H66M8 62H82" />
    ),
    process: (
      <>
        <path className="g-aux" d="M8 12H90" />
        <path className="g-aux" d="M16 26H82" />
        <path className="g-main" d="M26 40H72" />
        <path className="g-main" d="M38 54H60" />
        <path className="g-main" d="M46 62l3 4 3-4" />
      </>
    ),
    output: (
      <>
        <path className="g-aux" d="M10 6V64H92" />
        <path className="g-aux g-aux-dash" d="M10 26H92" />
        <path className="g-main" d="M16 56C30 56 36 44 46 42S60 48 68 26S84 16 90 12" />
        <circle className="g-node" cx="70" cy="26" r="4" />
      </>
    ),
  },

  // 03 COMPRENDRE — résultats dispersés → comparaison → facteur dominant.
  '03': {
    input: (
      <>
        {[[14, 16], [32, 40], [20, 58], [46, 26], [58, 52], [72, 18], [66, 36], [84, 58]].map(
          ([cx, cy]) => <circle key={`${cx}-${cy}`} className="g-point" cx={cx} cy={cy} r="3.5" />,
        )}
      </>
    ),
    process: (
      <>
        <path className="g-aux" d="M8 64H92" />
        <rect className="g-aux" x="14" y="36" width="14" height="28" />
        <rect className="g-aux" x="36" y="22" width="14" height="42" />
        <rect className="g-aux" x="58" y="46" width="14" height="18" />
        <rect className="g-aux" x="78" y="40" width="12" height="24" />
        <path className="g-main g-dash" d="M8 22H92" />
      </>
    ),
    output: (
      <>
        <path className="g-aux" d="M10 6V66" />
        <rect className="g-band" x="10" y="10" width="78" height="14" />
        <path className="g-main" d="M10 10H88V24" />
        <rect className="g-aux" x="10" y="30" width="48" height="14" />
        <rect className="g-aux" x="10" y="50" width="28" height="14" />
      </>
    ),
  },

  // 04 PRÉVOIR — historique → ajustement → projection encadrée.
  '04': {
    input: (
      <>
        <path className="g-aux" d="M10 6V64H92" />
        {[[18, 54], [34, 42], [50, 48], [66, 30], [82, 24]].map(([cx, cy]) => (
          <circle key={cx} className="g-point" cx={cx} cy={cy} r="3" />
        ))}
      </>
    ),
    process: (
      <>
        <path className="g-aux" d="M10 6V64H92" />
        {[[18, 54], [34, 42], [50, 48], [66, 30], [82, 24]].map(([cx, cy]) => (
          <circle key={cx} className="g-point" cx={cx} cy={cy} r="3" />
        ))}
        <path className="g-main" d="M14 56L88 22" />
      </>
    ),
    output: (
      <>
        <path className="g-aux" d="M10 6V64H92" />
        <path className="g-main" d="M14 54C26 54 32 42 44 46" />
        <path className="g-aux g-aux-dash" d="M44 6V64" />
        <path className="g-band" d="M44 46L90 22V58Z" />
        <path className="g-main g-dash" d="M44 46C60 42 76 36 90 34" />
      </>
    ),
  },

  // 05 AUTOMATISER — ressaisies → enchaînement → rapport sans intervention.
  '05': {
    input: (
      <>
        <rect className="g-aux" x="6" y="28" width="22" height="20" rx="2" />
        <rect className="g-aux" x="39" y="28" width="22" height="20" rx="2" />
        <rect className="g-aux" x="72" y="28" width="22" height="20" rx="2" />
        <path className="g-aux" d="M30 34l6 6M36 34l-6 6M63 34l6 6M69 34l-6 6" />
      </>
    ),
    process: (
      <>
        <rect className="g-aux" x="6" y="28" width="22" height="20" rx="2" />
        <rect className="g-aux" x="39" y="28" width="22" height="20" rx="2" />
        <rect className="g-aux" x="72" y="28" width="22" height="20" rx="2" />
        <path className="g-main" d="M28 38H39M61 38H72" />
        <circle className="g-node" cx="33.5" cy="38" r="3" />
        <circle className="g-node" cx="66.5" cy="38" r="3" />
      </>
    ),
    output: (
      <>
        <path className="g-main" d="M8 38H58" />
        <circle className="g-node" cx="8" cy="38" r="4" />
        <circle className="g-node-open" cx="33" cy="38" r="4.5" />
        <rect className="g-node-open" x="62" y="20" width="30" height="36" rx="2" />
        <path className="g-aux" d="M68 29H86M68 38H86M68 47H80" />
      </>
    ),
  },

  // 06 INNOVER — pistes testées → mesure du gain → capacité retenue.
  '06': {
    input: (
      <>
        <circle className="g-node" cx="10" cy="38" r="4" />
        <path className="g-aux g-aux-dash" d="M10 38C34 38 46 14 78 12" />
        <path className="g-aux g-aux-dash" d="M10 38H78" />
        <path className="g-aux g-aux-dash" d="M10 38C34 38 46 62 78 64" />
        {[12, 38, 64].map((cy) => (
          <circle key={cy} className="g-point" cx="82" cy={cy} r="3" />
        ))}
      </>
    ),
    process: (
      <>
        <path className="g-aux" d="M8 64H92" />
        <rect className="g-aux" x="16" y="48" width="14" height="16" />
        <rect className="g-band" x="42" y="20" width="14" height="44" />
        <path className="g-main" d="M42 20H56V64" />
        <rect className="g-aux" x="68" y="52" width="14" height="12" />
      </>
    ),
    output: (
      <>
        <path className="g-aux" d="M14 20l8 8M22 20l-8 8M14 48l8 8M22 48l-8 8" />
        <rect className="g-node-open" x="34" y="16" width="56" height="44" rx="3" />
        <path className="g-main" d="M50 38l8 9 16-19" />
      </>
    ),
  },
};

/** Un temps du récit : son dessin, dans le repère commun. */
export function JourneyArt({ id, stage }: { id: SolutionId; stage: keyof FigureStages }) {
  return (
    <svg className="journey-art" viewBox="0 0 100 76" aria-hidden="true">
      {stages[id][stage]}
    </svg>
  );
}
