'use client';

import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { useEffect, useRef, useState } from 'react';
import { products, rooms } from '../demo/products';
import { routes, sections } from '../routes';
import { holdDuringGlide, returnHomeThrough } from './nav-link';
import { formatPrice } from './price';
import { RoomWalkDoors } from './room-walk-doors';
import { RoomWalkPanels } from './room-walk-panels';

const productsBySlug = new Map(products.map((product) => [product.slug, product]));

const phoneWidth = 820;
/** Rooms side by side on the opening screen; a phone shows three and the rest wait off screen. */
const openingRoomsSmall = 3;
/** Scroll distance per pixel walked sideways. Below 1 the walk moves faster than the wheel. */
const walkRateWide = 0.75;
/** Share of the remaining distance the walk catches up per 60 Hz frame, so it glides after a flick. */
const follow = 0.16;
/**
 * Spring for a room widening under the pointer. Critically damped: it starts gently, settles in
 * about 0.7 s without overshoot, and keeps its speed when the pointer moves to another room.
 */
const hoverSpring = 9;

interface Panel {
  node: HTMLAnchorElement;
  image: HTMLImageElement | null;
  tag: HTMLElement | null;
  room: number;
  opens: boolean;
  ratio: number;
  focusX: number;
  focusY: number;
  /** Width once walking. */
  width: number;
  imageWidth: number;
  imageHeight: number;
}

/** What the doors and pan clicks need from the running walk. */
interface WalkControls {
  go: (room: number) => void;
  /** True while the opening screen shows, when a click picks the room instead of opening it. */
  opening: () => boolean;
}

export function RoomWalk() {
  const t = useTranslations('home');
  const walkRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const doorsRef = useRef<HTMLElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const controlsRef = useRef<WalkControls | null>(null);
  const [activeRoom, setActiveRoom] = useState(0);

  useEffect(() => {
    const walk = walkRef.current;
    const stage = stageRef.current;
    const heading = headingRef.current;
    const doors = doorsRef.current;
    const label = labelRef.current;
    if (!walk || !stage || !heading || !doors || !label) return;
    // Reduced motion keeps the plain sideways list that the CSS draws on its own.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const nodes = Array.from(stage.querySelectorAll<HTMLAnchorElement>('.room-walk__pan'));
    let panels: Panel[] = [];
    let small = false;
    let stageWidth = 0;
    let stageHeight = 0;
    let opening = 0;
    let total = 0;
    let rate = 1;
    let walkTop = 0;
    let starts: number[] = [];
    let current = 0;
    let hovered = -1;
    let weights = rooms.map(() => 1);
    const speeds = rooms.map(() => 0);
    let lastFrame = 0;
    let shownRoom = -1;
    let frame = 0;
    let open: boolean | null = null;

    const setOpen = (next: boolean) => {
      if (next === open) return;
      open = next;
      stage.classList.toggle('room-walk--open', next);
      doors.inert = !next;
      label.inert = !next;
    };

    const size = () => {
      small = window.innerWidth <= phoneWidth;
      stageWidth = stage.clientWidth;
      stageHeight = stage.clientHeight;
      opening = stageHeight * 1.05;
      rate = small ? 1 : walkRateWide;
      walkTop = walk.getBoundingClientRect().top + window.scrollY;
      starts = [];
      panels = [];
      let x = 0;

      for (const node of nodes) {
        const used = small ? node.dataset.small === 'true' : true;
        node.hidden = !used;
        if (!used) continue;
        const opens = node.dataset[small ? 'opensSmall' : 'opensWide'] === 'true';
        const room = Number(node.dataset.room);
        const ratio = Number(node.dataset.ratio);
        node.tabIndex = opens ? 0 : -1;
        if (opens) node.removeAttribute('aria-hidden');
        else node.setAttribute('aria-hidden', 'true');

        const width = small
          ? opens
            ? stageWidth
            : stageWidth * 0.86
          : ratio > 1
            ? stageWidth
            : Math.round(stageHeight * 0.667);
        // Tall enough to fill the stage at every width the panel passes through, with room to
        // drift for the parallax.
        const imageHeight =
          Math.max(
            stageHeight,
            width / ratio,
            (opens ? stageWidth * (small ? 0.36 : 0.42) : 0) / ratio,
          ) * 1.1;
        const image = node.querySelector<HTMLImageElement>('.room-walk__image');
        if (image) {
          image.style.width = `${imageHeight * ratio}px`;
          image.style.height = `${imageHeight}px`;
        }
        if (opens) starts[room] = x;
        panels.push({
          node,
          image,
          tag: node.querySelector<HTMLElement>('.room-walk__tag'),
          room,
          opens,
          ratio,
          focusX: Number(node.dataset.focusX),
          focusY: Number(node.dataset.focusY),
          width,
          imageWidth: imageHeight * ratio,
          imageHeight,
        });
        x += width;
      }

      total = x;
      walk.style.height = `${stageHeight + opening + Math.max(0, total - stageWidth) * rate}px`;
      schedule();
    };

    /** Crops the photo to its garment, drifting a little against the walk for depth. */
    const place = (panel: Panel, width: number, centre: number, depth: number) => {
      if (!panel.image) return;
      const drift =
        depth * Math.max(-1, Math.min(1, (centre - stageWidth / 2) / stageWidth)) * 0.07;
      const x = Math.min(
        0,
        Math.max(
          width - panel.imageWidth,
          width / 2 - panel.focusX * panel.imageWidth - drift * panel.imageWidth,
        ),
      );
      const y = -(panel.imageHeight - stageHeight) * panel.focusY;
      panel.image.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };

    // One abort removes every listener this walk adds, on the page and on the stage.
    const listeners = new AbortController();
    const { signal } = listeners;
    // While a header link glides past, the walk holds its frame and then catches up out of sight.
    const glide = holdDuringGlide(signal, () => {
      current = Math.max(0, window.scrollY - walkTop);
      schedule();
    });

    const draw = () => {
      frame = 0;
      if (glide.held()) return;
      const time = performance.now();
      // Seconds since the last frame, capped so a tab coming back from the background does not leap.
      const step = lastFrame ? Math.min(1 / 30, (time - lastFrame) / 1000) : 1 / 60;
      lastFrame = time;
      const target = Math.max(0, window.scrollY - walkTop);
      current += (target - current) * (1 - (1 - follow) ** (step * 60));
      if (Math.abs(target - current) < 0.4) current = target;
      let busy = current !== target;

      const raw = Math.min(1, current / opening);
      const eased = raw * raw * (3 - 2 * raw);
      const across = small ? openingRoomsSmall : rooms.length;

      let sum = 0;
      weights = weights.map((weight, index) => {
        const goal = hovered < 0 || raw > 0.02 ? 1 : index === hovered ? 2 : 0.75;
        let speed = speeds[index] ?? 0;
        speed += (hoverSpring ** 2 * (goal - weight) - 2 * hoverSpring * speed) * step;
        let next = weight + speed * step;
        if (Math.abs(goal - next) > 0.001 || Math.abs(speed) > 0.01) busy = true;
        else {
          next = goal;
          speed = 0;
        }
        speeds[index] = speed;
        sum += next;
        return next;
      });

      const shift = Math.max(0, Math.min(total - stageWidth, (current - opening) / rate));
      const shade = Math.max(0, 1 - eased * 1.6).toFixed(3);
      const tagOpacity = String(Math.max(0, 1 - eased * 4));
      let x = -shift;
      let now = 0;

      for (const panel of panels) {
        const start = panel.opens
          ? (stageWidth / across) * (weights[panel.room] ?? 1) * (rooms.length / sum)
          : 0;
        const width = start + (panel.width - start) * eased;
        const style = panel.node.style;
        if (x < stageWidth && x + width > 0) {
          // One pixel of overlap hides seams; whole-pixel rounding would make edges step while easing.
          style.width = `${width < 0.5 ? 0 : width + 1}px`;
          style.transform = `translate3d(${x}px, 0, 0)`;
          style.setProperty('--shade', shade);
          if (panel.tag) panel.tag.style.opacity = tagOpacity;
          place(panel, width, x + width / 2, eased);
        } else {
          style.transform = `translate3d(${stageWidth + 50}px, 0, 0)`;
          style.width = `${panel.width}px`;
        }
        if (x <= stageWidth * 0.4) now = panel.room;
        x += width;
      }

      heading.style.transform = `translate3d(${-eased * stageWidth * 0.5}px, 0, 0)`;
      heading.style.opacity = String(Math.max(0, 1 - eased * 2.2));
      setOpen(eased > 0.85);
      if (now !== shownRoom) {
        shownRoom = now;
        setActiveRoom(now);
      }
      if (busy) schedule();
      else lastFrame = 0;
    };

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(draw);
    };

    const go = (room: number) => {
      const start = Math.min(starts[room] ?? 0, Math.max(0, total - stageWidth));
      window.scrollTo({ top: walkTop + opening + start * rate + 2, behavior: 'smooth' });
    };
    controlsRef.current = { go, opening: () => current < opening * 0.5 };

    // The logo brings back the opening screen through the first open room.
    const atFirstRoom = () => (current = opening);
    returnHomeThrough(signal, () => walkTop + opening, atFirstRoom);

    const roomOf = (target: EventTarget | null) => {
      const pan = target instanceof Element ? target.closest<HTMLElement>('.room-walk__pan') : null;
      return pan ? Number(pan.dataset.room) : -1;
    };
    const hover = (room: number) => {
      if (room === hovered) return;
      hovered = room;
      schedule();
    };
    const pointerOver = (event: PointerEvent) => {
      if (event.pointerType === 'mouse') hover(roomOf(event.target));
    };
    const pointerLeave = () => hover(-1);
    const focusIn = (event: FocusEvent) => hover(roomOf(event.target));
    const focusOut = (event: FocusEvent) => hover(roomOf(event.relatedTarget));

    // Once inside a room, a sideways swipe walks too, not only an up and down one.
    let touchX: number | null = null;
    const touchStart = (event: TouchEvent) => {
      touchX = event.touches[0]?.clientX ?? null;
    };
    const touchMove = (event: TouchEvent) => {
      const x = event.touches[0]?.clientX;
      if (touchX === null || x === undefined || current < opening) return;
      window.scrollBy(0, (touchX - x) * rate);
      touchX = x;
    };

    stage.addEventListener('pointerover', pointerOver, { signal });
    stage.addEventListener('pointerleave', pointerLeave, { signal });
    stage.addEventListener('focusin', focusIn, { signal });
    stage.addEventListener('focusout', focusOut, { signal });
    stage.addEventListener('touchstart', touchStart, { passive: true, signal });
    stage.addEventListener('touchmove', touchMove, { passive: true, signal });
    window.addEventListener('scroll', schedule, { passive: true, signal });
    window.addEventListener('resize', size, { signal });
    walk.classList.add('room-walk--live');
    size();

    return () => {
      listeners.abort();
      if (frame) window.cancelAnimationFrame(frame);
      controlsRef.current = null;
      walk.classList.remove('room-walk--live');
      walk.style.height = '';
    };
  }, []);

  const room = rooms[activeRoom] ?? rooms[0]!;
  const product = productsBySlug.get(room.product) ?? products[0]!;
  const sizes = product.sizes;

  const goToRoom = (index: number) => controlsRef.current?.go(index);
  const pickRoom = (index: number) => {
    if (!controlsRef.current?.opening()) return false;
    goToRoom(index);
    return true;
  };

  return (
    <section id={sections.rooms} className="room-walk" aria-label={t('roomSection')} ref={walkRef}>
      <div className="room-walk__stage" ref={stageRef}>
        <RoomWalkPanels onRoomClick={pickRoom} />
        <h1 className="room-walk__say" ref={headingRef}>
          <span>{t('heroFirst')}</span> <span>{t('heroSecond')}</span>
        </h1>
        <div className="room-walk__label" ref={labelRef} aria-live="polite">
          <h2>{product.name}</h2>
          <p>
            <b>{formatPrice(product.price)}</b>
            <span>{t('roomSizes', { sizes: `${sizes[0]} to ${sizes.at(-1)}` })}</span>
          </p>
          <Link className="room-walk__cta" href={routes.product(product.slug)}>
            {t('roomCta', { product: product.name.split(' ').at(-1) ?? '' })}
          </Link>
        </div>
        <RoomWalkDoors activeRoom={activeRoom} doorsRef={doorsRef} goToRoom={goToRoom} />
      </div>
    </section>
  );
}
