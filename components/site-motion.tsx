'use client';

/**
 * site-motion.tsx — Le seul script d'animation du site.
 * Trois rôles : la mise à l'échelle des écrans animés des pages solutions (voir
 * `scaleScreens`), le repli des entrées à l'écran pour les navigateurs sans
 * animations CSS au défilement, et la position du pointeur pour la lampe
 * d'inspection des cartes. Ne rend rien.
 */
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Ajuste l'échelle de chaque écran animé (pages solutions) à la largeur de son conteneur.
 * En JavaScript plutôt qu'en CSS pur (fonctions trigonométriques et unités de conteneur) :
 * ce calcul y est mal pris en charge par certaines versions de Safari/WebKit, qui laissent
 * l'écran invisible. Le scale(0.5) du CSS reste le repli sans script (règle A4).
 *
 * Les écrans ne sont pas tous dans le DOM quand ce script s'exécute : les pages de domaine
 * sont prérendues partiellement, et leur contenu arrive en flux après la coque. Un écran
 * observé trop tôt, ou jamais observé, garderait le repli scale(0.5) — petit, en haut à
 * gauche de son cadre — jusqu'au rechargement de la page. On observe donc aussi les ajouts
 * au document, et non le seul instantané du départ.
 * @returns La fonction qui arrête l'observation.
 */
function scaleScreens(): () => void {
  const observer = new ResizeObserver((entries) => {
    for (const entry of entries) {
      const canvas = entry.target.querySelector<HTMLElement>('.screen-canvas');
      if (canvas) canvas.style.transform = `scale(${entry.contentRect.width / 900})`;
    }
  });

  // Chaque écran n'est observé qu'une fois, même si le document change souvent.
  const observed = new WeakSet<Element>();
  const observeScreens = () => {
    for (const view of document.querySelectorAll('.screen-view')) {
      if (observed.has(view)) continue;
      observed.add(view);
      observer.observe(view);
    }
  };

  observeScreens();
  const watcher = new MutationObserver(observeScreens);
  watcher.observe(document.body, { childList: true, subtree: true });

  return () => {
    watcher.disconnect();
    observer.disconnect();
  };
}

/**
 * Révèle chaque élément .reveal ou .draw à sa première entrée à l'écran.
 * Seuls les éléments encore hors de l'écran sont masqués : rien de visible
 * ne disparaît au chargement du script.
 * @returns La fonction qui arrête l'observation.
 */
function observeEntries(): () => void {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const kind = entry.target.classList.contains('draw') ? 'draw' : 'reveal';
      entry.target.classList.replace(`${kind}-pending`, `${kind}-in`);
      observer.unobserve(entry.target);
    }
  }, { rootMargin: '0px 0px -10% 0px' });

  document.querySelectorAll('.reveal, .draw').forEach((element) => {
    if (element.getBoundingClientRect().top < window.innerHeight) return;
    element.classList.add(element.classList.contains('draw') ? 'draw-pending' : 'reveal-pending');
    observer.observe(element);
  });

  return () => observer.disconnect();
}

/**
 * Transmet la position du pointeur à la carte survolée par les variables
 * CSS --mx et --my (en pixels), au plus une fois par image.
 * @returns La fonction qui retire l'écouteur.
 */
function trackPointer(): () => void {
  let frame = 0;

  const onMove = (event: PointerEvent) => {
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      const target = event.target instanceof Element ? event.target : null;

      const card = target?.closest<HTMLElement>('.card');
      if (card) {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${event.clientX - rect.left}px`);
        card.style.setProperty('--my', `${event.clientY - rect.top}px`);
      }
    });
  };

  document.addEventListener('pointermove', onMove, { passive: true });
  return () => {
    document.removeEventListener('pointermove', onMove);
    cancelAnimationFrame(frame);
  };
}

export function SiteMotion() {
  // Relancé à chaque changement de page, pour observer les nouveaux éléments.
  const pathname = usePathname();

  useEffect(() => {
    const cleanups: (() => void)[] = [scaleScreens()];
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      if (!CSS.supports('animation-timeline: view()')) cleanups.push(observeEntries());
      if (matchMedia('(pointer: fine)').matches) cleanups.push(trackPointer());
    }
    return () => cleanups.forEach((cleanup) => cleanup());
  }, [pathname]);

  return null;
}
