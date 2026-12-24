'use client';

import Link from 'next/link';
import { useEffect, type ComponentProps, type MouseEvent } from 'react';

/**
 * Sent as a link starts gliding, so scroll-driven sections (the room walk) hold their frame
 * instead of playing through as the page passes them.
 */
export const glideEvent = 'storeloom:glide';
const glideEnds = ['scrollend', 'wheel', 'touchstart'] as const;

/**
 * Holds a scroll-driven section from the moment a glide starts until the scroll ends or the
 * visitor scrolls by hand, then calls `release` so it can catch up in one step. The signal
 * removes its listeners.
 */
export function holdDuringGlide(signal: AbortSignal, release: () => void) {
  let held = false;
  const hold = () => {
    held = true;
  };
  const end = () => {
    if (!held) return;
    held = false;
    release();
  };
  window.addEventListener(glideEvent, hold, { signal });
  glideEnds.forEach((name) => window.addEventListener(name, end, { passive: true, signal }));
  return { held: () => held };
}

/**
 * A link that glides to its section when the section is on this page, without touching the
 * URL, so a second click still works and the back button is not filled with jumps. From any
 * other page it navigates as usual. Focus follows, so keyboard and screen reader users land
 * where they asked to go.
 */
export function NavLink({
  href,
  onClick,
  ...props
}: ComponentProps<typeof Link> & { href: string }) {
  const glide = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    const hash = href.split('#')[1];
    const section = hash ? document.getElementById(hash) : null;
    if (!section || event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey) {
      return;
    }
    event.preventDefault();
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!still) window.dispatchEvent(new Event(glideEvent));
    section.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'start' });
    if (!section.hasAttribute('tabindex')) section.setAttribute('tabindex', '-1');
    section.focus({ preventScroll: true });
  };

  return <Link href={href} onClick={glide} {...props} />;
}

/**
 * Sent when the logo is clicked on the page it links to. Cancelable: a section that owns the
 * top of the page (the room walk) cancels it and takes the visitor back itself.
 */
export const homeEvent = 'storeloom:home';

/**
 * For the section at the top of the page (the room walk): answers the logo by cutting at once
 * to `point()` when the visitor is further down, then gliding to the top, so the section plays
 * its last stretch in reverse instead of racing through everything above. `cut` lets it jump
 * its own frame to match.
 */
export function returnHomeThrough(signal: AbortSignal, point: () => number, cut: () => void) {
  const home = (event: Event) => {
    event.preventDefault();
    if (window.scrollY > point()) {
      window.scrollTo({ top: point(), behavior: 'instant' });
      cut();
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  window.addEventListener(homeEvent, home, { signal });
}

/**
 * The logo. On its own page it takes the visitor back to the top instead of reloading the route,
 * which in the App Router would keep the scroll where it is. Elsewhere it navigates as usual.
 */
export function HomeLink({
  href,
  onClick,
  ...props
}: ComponentProps<typeof Link> & { href: string }) {
  const home = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (
      window.location.pathname !== href ||
      event.defaultPrevented ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey
    ) {
      return;
    }
    event.preventDefault();
    const handled = !window.dispatchEvent(new Event(homeEvent, { cancelable: true }));
    if (handled) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: still ? 'auto' : 'smooth' });
  };

  return <Link href={href} onClick={home} {...props} />;
}

/** How long a landing keeps the section in place while the page above it settles. */
const settleFor = 2000;
const takeOver = ['wheel', 'touchstart', 'keydown', 'pointerdown'] as const;

/**
 * For a section that links from other pages land on. Sections above it change height in script
 * after the browser has jumped (the room walk does) and photos keep loading, so for a moment
 * every change of page size lands it again, until the visitor scrolls themselves. The hash
 * stays: removing it makes Next.js treat the change as a navigation and scroll again.
 */
export function useSectionLanding(id: string) {
  useEffect(() => {
    if (window.location.hash !== `#${id}`) return;
    const land = () => document.getElementById(id)?.scrollIntoView({ block: 'start' });
    const sizes = new ResizeObserver(land);
    const stop = () => {
      sizes.disconnect();
      window.clearTimeout(timer);
      takeOver.forEach((name) => window.removeEventListener(name, stop));
    };
    const timer = window.setTimeout(stop, settleFor);
    takeOver.forEach((name) => window.addEventListener(name, stop, { passive: true }));
    sizes.observe(document.body);
    land();
    return stop;
  }, [id]);
}
