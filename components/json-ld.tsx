/**
 * json-ld.tsx — Données structurées d'une page, au format JSON-LD
 * (PRD, section 9.4). Lues par les moteurs de recherche, invisibles à l'écran.
 */

/** Insère un objet schema.org dans la page. */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  // Le caractère « < » est échappé : un texte ne peut pas fermer la balise.
  const json = JSON.stringify({ '@context': 'https://schema.org', ...data }).replace(/</g, '\\u003c');
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
