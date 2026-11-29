/**
 * use-url-step.ts — Étape de saisie courante, tenue dans l'URL (règle F3).
 * « ?step=2 » est lu dans le navigateur : la page reste statique, et le
 * bouton Retour du navigateur ramène à l'étape précédente.
 */
import { useSyncExternalStore } from 'react';

const listeners = new Set<() => void>();

/** Écoute le bouton Retour du navigateur et les changements d'étape du formulaire. */
function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  window.addEventListener('popstate', listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener('popstate', listener);
  };
}

/** Étape demandée par l'URL ; 1 si le paramètre est absent ou invalide. */
function readStep(): number {
  const step = Number(new URLSearchParams(window.location.search).get('step'));
  return Number.isInteger(step) && step >= 1 ? step : 1;
}

/** Inscrit l'étape dans l'URL, comme une nouvelle entrée de l'historique. */
function goToStep(step: number, replace = false): void {
  if (replace) window.history.replaceState(null, '', `?step=${step}`);
  else window.history.pushState(null, '', `?step=${step}`);
  listeners.forEach((listener) => listener());
}

/** @returns L'étape demandée par l'URL et la fonction qui en change. */
export function useUrlStep(): [number, (step: number, replace?: boolean) => void] {
  // Au rendu serveur, l'URL est inconnue : première étape.
  return [useSyncExternalStore(subscribe, readStep, () => 1), goToStep];
}
