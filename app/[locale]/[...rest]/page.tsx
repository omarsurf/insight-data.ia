/**
 * page.tsx — Toute adresse inconnue sous une langue.
 * Renvoie vers la page 404 de la langue (not-found.tsx) ; sans cette route,
 * une adresse inconnue afficherait la page 404 par défaut du framework.
 */
import { notFound } from 'next/navigation';

/**
 * Le layout impose des pages statiques : la route déclare donc un chemin
 * d'exemple. Tout autre chemin est rendu à la première visite, puis gardé.
 */
export function generateStaticParams() {
  return [{ rest: ['introuvable'] }];
}

export default function Page() {
  notFound();
}
