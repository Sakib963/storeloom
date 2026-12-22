'use client';

import { useEffect } from 'react';

const phoneWidth = 820;
const skipEvents = ['wheel', 'touchstart', 'keydown', 'pointerdown'] as const;

// Once per page load: the sequence belongs to the page, not to one mount, so a remount in
// development must not start a second set of shutters.
let started = false;

/**
 * The door into the C (docs/design.md), ported from the mockup's opening script with its
 * timings and easing: the leaf closes, the name slides out of the C, the logo travels from the
 * middle of the screen to the header, the shutters open on the rooms and the headline rises.
 * It runs only when the head script set `pre`; any scroll, tap or key jumps to the end.
 */
export function Opening() {
  useEffect(() => {
    const root = document.documentElement;
    if (started || !root.classList.contains('pre')) return;
    started = true;
    void play(root);
  }, []);

  return null;
}

async function play(root: HTMLElement) {
  const logo = document.querySelector<HTMLElement>('.site-logo');
  const mark = logo?.querySelector('svg');
  const word = document.querySelector<HTMLElement>('.site-logo__word');
  const leaf = document.querySelector<SVGElement>('.site-logo__leaf');
  const stage = document.querySelector<HTMLElement>('.room-walk__stage');
  if (!logo || !mark || !word || !leaf || !stage) {
    root.classList.remove('pre');
    return;
  }

  const tokens = getComputedStyle(root);
  const ease = tokens.getPropertyValue('--ease-door').trim();
  const swing = tokens.getPropertyValue('--ease-swing').trim();
  const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));
  const all: Animation[] = [];
  let skip = false;
  let over: (() => void) | undefined;
  const quit = () => {
    skip = true;
    all.forEach((animation) => animation.finish());
    over?.();
  };
  skipEvents.forEach((name) => addEventListener(name, quit, { passive: true }));

  const go = (element: Element, keyframes: Keyframe[], options: KeyframeAnimationOptions) => {
    const animation = element.animate(keyframes, { fill: 'both', easing: ease, ...options });
    all.push(animation);
    if (skip) animation.finish();
    return animation.finished;
  };
  // A skip resolves every pending wait at once, so the end state follows straight away.
  const or = (promise: Promise<unknown>) =>
    Promise.race([
      promise,
      new Promise<void>((resolve) => {
        over = resolve;
      }),
    ]);

  if (scrollY > 40) skip = true;

  const small = innerWidth <= phoneWidth;
  const shutters = document.createElement('div');
  shutters.className = 'opening-shutters';
  shutters.setAttribute('aria-hidden', 'true');
  shutters.innerHTML = '<i></i>'.repeat(small ? 6 : 10);
  stage.append(shutters);
  const words = Array.from(document.querySelectorAll('.room-walk__say span'));
  words.forEach((span) => {
    void go(span, [{ opacity: 0 }, { opacity: 0 }], { duration: 1 });
  });
  root.classList.add('ready');
  const pictures = firstPhotos(stage, small);

  const family = getComputedStyle(word).fontFamily;
  await or(Promise.race([document.fonts.load(`400 40px ${family}`), wait(700)]));

  const box = logo.getBoundingClientRect();
  const markBox = mark.getBoundingClientRect();
  const scale = innerWidth < phoneWidth ? 2.4 : 3.2;
  const dy = innerHeight / 2 - (box.top + box.height / 2);
  const originX = box.left + box.width / 2;
  const dx = innerWidth / 2 - originX;
  const middle = `translate(${dx}px, ${dy}px) scale(${scale})`;
  const markFirst = `translate(${dx - (markBox.left + markBox.width / 2 - originX) * scale}px, ${dy}px) scale(${scale})`;
  const hidden = 'inset(-20% 100% -20% 0)';

  logo.style.visibility = 'visible';
  void go(
    logo,
    [
      { transform: markFirst, opacity: 0 },
      { transform: markFirst, opacity: 1 },
    ],
    {
      duration: 250,
      easing: 'linear',
    },
  );
  void go(word, [{ clipPath: hidden }, { clipPath: hidden }], { duration: 1 });
  // The leaf is drawn with the scale property, so the animation must use scale too.
  void go(leaf, [{ scale: '1 1' }, { scale: '0 1' }], { duration: 650, delay: 180, easing: swing });
  await or(wait(690));

  void go(logo, [{ transform: markFirst }, { transform: middle }], { duration: 600 });
  await go(word, [{ clipPath: hidden }, { clipPath: 'inset(-20% -5% -20% 0)' }], { duration: 600 });

  await or(Promise.race([pictures, wait(1500)]));

  const home = go(logo, [{ transform: middle }, { transform: 'none' }], {
    duration: 850,
    easing: swing,
  });
  const panes = Array.from(shutters.children).map((pane, index) =>
    go(pane, [{ transform: 'none' }, { transform: 'scaleX(0)' }], {
      duration: 900,
      delay: 60 + (index >> 1) * 70,
      easing: swing,
    }),
  );
  const rise = words.map((span, index) =>
    go(
      span,
      [
        { opacity: 0, transform: 'translateY(45%)' },
        { opacity: 1, transform: 'none' },
      ],
      {
        duration: 700,
        delay: 620 + index * 110,
      },
    ),
  );
  const rest = Array.from(document.querySelectorAll('.opening-fade')).map((element) =>
    go(element, [{ opacity: 0 }, { opacity: 1 }], { duration: 400, delay: 700, easing: 'linear' }),
  );

  await Promise.all([home, ...panes, ...rise, ...rest]);
  root.classList.remove('pre', 'ready');
  shutters.remove();
  logo.style.visibility = '';
  all.forEach((animation) => animation.cancel());
  skipEvents.forEach((name) => removeEventListener(name, quit));
}

/** Resolves when the photo of every room on the opening screen is ready to draw. */
function firstPhotos(stage: HTMLElement, small: boolean) {
  const opens = small ? 'data-opens-small' : 'data-opens-wide';
  const images = stage.querySelectorAll<HTMLImageElement>(`.room-walk__pan[${opens}='true'] img`);
  // A photo that fails still lets the opening go on; the cap in the sequence is only a ceiling.
  return Promise.all(Array.from(images, (image) => image.decode().catch(() => undefined)));
}
