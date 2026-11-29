/**
 * abuse.ts — Refus des envois abusifs de formulaire.
 * Une Server Action est un point d'entrée POST public : son identifiant est
 * dans le code envoyé au navigateur, et le champ piège comme le contrôle
 * d'origine de Next.js n'arrêtent qu'un navigateur tiers, jamais un script.
 * Deux garde-fous sont donc posés ici : l'en-tête « Origin » est exigé, et
 * le nombre d'envois par adresse IP est borné.
 *
 * Le compteur vit en mémoire, par instance de serveur : il freine l'abus
 * sans le rendre impossible, et ne remplace pas une règle de pare-feu chez
 * l'hébergeur, qui seule voit toutes les requêtes.
 */
import { headers } from 'next/headers';
import { isDryRun } from './delivery';

/** Fenêtre d'observation et nombre d'envois autorisés par adresse. */
const windowMs = 10 * 60 * 1000;
const maxAttempts = 5;
/** Plafond du nombre d'adresses suivies, pour borner la mémoire. */
const maxTracked = 10_000;

/** Horodatages des envois récents, par adresse. */
const attempts = new Map<string, number[]>();

/** Oublie les adresses dont la fenêtre est écoulée. */
function forgetExpired(now: number): void {
  for (const [address, times] of attempts) {
    if (times.every((at) => now - at >= windowMs)) attempts.delete(address);
  }
}

/**
 * Enregistre un envoi et dit s'il dépasse la limite.
 * Exportée pour les tests ; le code du site passe par isAbusive.
 * @param address Adresse IP du visiteur.
 * @returns Vrai si l'envoi doit être refusé.
 */
export function recordAttempt(address: string, now = Date.now()): boolean {
  if (attempts.size > maxTracked) forgetExpired(now);
  // Mémoire toujours saturée : on repart de zéro plutôt que de grossir.
  if (attempts.size > maxTracked) attempts.clear();

  const recent = (attempts.get(address) ?? []).filter((at) => now - at < windowMs);
  attempts.set(address, recent);
  if (recent.length >= maxAttempts) return true;

  recent.push(now);
  return false;
}

/**
 * Vrai si la requête en cours doit être refusée : origine absente ou
 * étrangère au site, ou trop d'envois depuis la même adresse.
 */
export async function isAbusive(): Promise<boolean> {
  const list = await headers();

  // Tout navigateur envoie « Origin » sur une requête POST ; son absence
  // signale un script. Next.js, lui, laisse passer la requête sans en-tête.
  const origin = list.get('origin');
  const host = list.get('x-forwarded-host') ?? list.get('host');
  if (!origin || !host) return true;
  try {
    if (new URL(origin).host !== host) return true;
  } catch {
    return true;
  }

  // En mode d'essai, aucun envoi réel n'a lieu : rien à protéger, et les
  // tests de bout en bout enchaînent les envois depuis la même adresse.
  if (isDryRun) return false;

  // « x-real-ip » est posé par l'hébergeur ; la première valeur de
  // « x-forwarded-for » est le client. Une adresse introuvable est traitée
  // comme une seule et même adresse, donc limitée.
  const forwarded = list.get('x-forwarded-for')?.split(',')[0]?.trim();
  return recordAttempt(list.get('x-real-ip') ?? forwarded ?? 'inconnue');
}
