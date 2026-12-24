'use client';

import { useTranslations } from 'next-intl';
import { useEffect, useState, useSyncExternalStore, type RefObject } from 'react';

const reducedMotion = '(prefers-reduced-motion: reduce)';
function subscribeMotion(onChange: () => void) {
  const query = window.matchMedia(reducedMotion);
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
}
function subscribeVisibility(onChange: () => void) {
  document.addEventListener('visibilitychange', onChange);
  return () => document.removeEventListener('visibilitychange', onChange);
}

/**
 * Whether photos that change on their own may move now: the element is on screen, the tab is
 * open and the visitor has not asked for reduced motion. Shared by every section that turns, so
 * they all stop for the same reasons.
 */
export function useMayTurn(ref: RefObject<HTMLElement | null>): boolean {
  const [inView, setInView] = useState(false);
  const motion = useSyncExternalStore(
    subscribeMotion,
    () => !window.matchMedia(reducedMotion).matches,
    () => false,
  );
  const pageShown = useSyncExternalStore(
    subscribeVisibility,
    () => document.visibilityState === 'visible',
    () => false,
  );

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => setInView(!!entry?.isIntersecting), {
      threshold: 0.2,
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, [ref]);

  return inView && pageShown && motion;
}

/** Stops and restarts photos that change on their own (WCAG 2.2.2). Hidden for reduced motion. */
export function PauseButton({ playing, onToggle }: { playing: boolean; onToggle: () => void }) {
  const t = useTranslations('home');
  return (
    <button
      type="button"
      className="pause-button"
      aria-label={playing ? t('photosPause') : t('photosPlay')}
      onClick={onToggle}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        {playing ? <path d="M8 5v14M16 5v14" /> : <path d="M7 4.5v15l12-7.5z" />}
      </svg>
    </button>
  );
}
