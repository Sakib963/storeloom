import { routes } from '../routes';

/** Set on the first page of a visit, so the opening plays once and only when the visit starts at home. */
export const openingSeenKey = 'storeloom-opening';

/**
 * Runs in the head before first paint, so the page never flashes its finished state before the
 * opening hides it. `pre` holds the empty white page; the opening adds `ready` when it starts.
 * If it never starts, the timer gives the page back, so a script failure never leaves it blank.
 * Storage can throw in private modes; then the opening simply does not play.
 */
export const openingScript = `(function(){try{var r=document.documentElement,s=sessionStorage,seen=s.getItem('${openingSeenKey}');s.setItem('${openingSeenKey}','1');if(seen||location.pathname!=='${routes.home}'||location.hash||matchMedia('(prefers-reduced-motion: reduce)').matches)return;r.classList.add('pre');setTimeout(function(){if(!r.classList.contains('ready'))r.classList.remove('pre')},4000)}catch(e){}})()`;
