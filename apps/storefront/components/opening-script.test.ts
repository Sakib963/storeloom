import { runInNewContext } from 'node:vm';
import { describe, expect, it, vi } from 'vitest';
import { openingScript, openingSeenKey } from './opening-script';

interface Visit {
  path?: string;
  hash?: string;
  reducedMotion?: boolean;
  seen?: boolean;
  storageFails?: boolean;
}

/** Runs the real head script against a fake page and reports what it did. */
function run({
  path = '/',
  hash = '',
  reducedMotion = false,
  seen = false,
  storageFails = false,
}: Visit) {
  const classes = new Set<string>();
  const store = new Map<string, string>(seen ? [[openingSeenKey, '1']] : []);
  const timers: (() => void)[] = [];
  const page = {
    document: {
      documentElement: {
        classList: {
          add: (name: string) => classes.add(name),
          remove: (name: string) => classes.delete(name),
          contains: (name: string) => classes.has(name),
        },
      },
    },
    location: { pathname: path, hash },
    matchMedia: vi.fn(() => ({ matches: reducedMotion })),
    sessionStorage: {
      getItem: (key: string) => {
        if (storageFails) throw new Error('blocked');
        return store.get(key) ?? null;
      },
      setItem: (key: string, value: string) => store.set(key, value),
    },
    setTimeout: (callback: () => void) => timers.push(callback),
  };
  runInNewContext(openingScript, page);
  return { classes, store, fireTimers: () => timers.forEach((timer) => timer()) };
}

describe('opening head script', () => {
  it('plays on the first homepage view of a visit', () => {
    const { classes, store } = run({});
    expect(classes.has('pre')).toBe(true);
    expect(store.get(openingSeenKey)).toBe('1');
  });

  it('does not play twice in one visit', () => {
    expect(run({ seen: true }).classes.has('pre')).toBe(false);
  });

  it('does not play on other pages, but marks the visit as started', () => {
    const { classes, store } = run({ path: '/shop' });
    expect(classes.has('pre')).toBe(false);
    expect(store.get(openingSeenKey)).toBe('1');
  });

  it('does not play when the link jumps to a section further down', () => {
    expect(run({ hash: '#new-in' }).classes.has('pre')).toBe(false);
  });

  it('does not play when the visitor asks for reduced motion', () => {
    expect(run({ reducedMotion: true }).classes.has('pre')).toBe(false);
  });

  it('shows the page when storage is blocked', () => {
    expect(run({ storageFails: true }).classes.has('pre')).toBe(false);
  });

  it('gives the page back if the opening never starts', () => {
    const visit = run({});
    visit.fireTimers();
    expect(visit.classes.has('pre')).toBe(false);
  });

  it('leaves a started opening alone when the timer fires', () => {
    const visit = run({});
    visit.classes.add('ready');
    visit.fireTimers();
    expect(visit.classes.has('pre')).toBe(true);
  });
});
