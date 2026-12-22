'use client';

import Link from 'next/link';
import { useEffect, type ComponentProps, type MouseEvent } from 'react';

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
    section.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'start' });
    if (!section.hasAttribute('tabindex')) section.setAttribute('tabindex', '-1');
    section.focus({ preventScroll: true });
  };

  return <Link href={href} onClick={glide} {...props} />;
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
