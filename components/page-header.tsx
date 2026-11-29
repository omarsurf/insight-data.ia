/**
 * page-header.tsx — En-tête et corps d'une page détaillée.
 * Sur ordinateur, l'étiquette se place dans la marge technique (colonnes 1-2)
 * et le contenu occupe les colonnes 3 à 12 (décision S5, DESIGN_SYSTEM.md §4.1).
 * Le titre de niveau 1 de la page s'y trouve.
 */
import type { ReactNode } from 'react';

interface PageBodyProps {
  /** Étiquette mono de la marge technique. */
  label: string;
  title: string;
  /** Tout ce qui suit le titre : chapeau, blocs, listes. */
  children: ReactNode;
  /**
   * Centre le contenu avec une marge symétrique (colonnes 3 à 10) au lieu
   * d'aller jusqu'au bord (colonnes 3 à 12). Écart à S5, réservé aux pages
   * de détail Solutions et à Contact (DESIGN_SYSTEM.md §11.1, décisions D12 et D15).
   */
  centered?: boolean;
}

export function PageBody({ label, title, children, centered = false }: PageBodyProps) {
  return (
    <div className="wrap grid gap-8 py-(--space-section) lg:grid-cols-12 lg:gap-6">
      <p className="label lg:col-span-2">{label}</p>
      <div className={`grid gap-12 ${centered ? 'lg:col-start-3 lg:col-span-8' : 'lg:col-span-10'}`}>
        <h1 className="t-h1">{title}</h1>
        {children}
      </div>
    </div>
  );
}
