/**
 * blocks.tsx — Blocs de contenu communs à plusieurs pages :
 * exemple d'application, note conditionnelle, phrase d'objectif
 * (design system, sections 7.7 à 7.9) et liste des refus.
 */

interface ExampleBlockProps {
  label: string;
  /** Titre du bloc ; présent pour les situations typiques de l'accueil. */
  title?: string;
  paragraphs: string[];
}

/** Bloc « Exemple d'application », avec repères d'angle et ligne de cote. */
export function ExampleBlock({ label, title, paragraphs }: ExampleBlockProps) {
  return (
    <div className="example corners reveal">
      <p className="label">{label}</p>
      {title && <h3 className="t-h3">{title}</h3>}
      {paragraphs.map((paragraph) => <p key={paragraph} className="max-w-[68ch]">{paragraph}</p>)}
    </div>
  );
}

/** Mise en garde de faisabilité : bande hachurée, texte aussi lisible que le reste. */
export function ConditionNote({ label, text }: { label: string; text: string }) {
  return (
    <div className="note">
      <p className="label">{label}</p>
      <p className="max-w-[68ch]">{text}</p>
    </div>
  );
}

/** Phrase « Notre objectif : … », précédée d'un trait cyan. */
export function Goal({ text }: { text: string }) {
  return (
    <div className="goal">
      <p className="t-lead max-w-[68ch]">{text}</p>
    </div>
  );
}

/** Liste numérotée de ce que la société refuse de promettre. */
export function Refusals({ items }: { items: string[] }) {
  return (
    <ol>
      {items.map((item, index) => (
        <li key={item} className="reveal flex items-baseline gap-4 border-b border-rule py-3">
          <span className="label">{String(index + 1).padStart(2, '0')}</span>
          <span className="t-h3">{item}</span>
        </li>
      ))}
    </ol>
  );
}
