import { shop } from '@storeloom/config';

/**
 * The open door that forms the C, then the rest of the name in Imbue (docs/design.md). The door
 * alone is the icon, so the word is hidden from screen readers; the link names the shop.
 */
export function DoorLogo() {
  return (
    <span className="group/logo flex items-baseline gap-[0.07em] font-display text-4xl leading-none font-normal">
      <svg
        className="h-[0.665em] w-auto overflow-visible fill-current"
        viewBox="0 0 20 36"
        aria-hidden="true"
      >
        <path d="M0 0H20V2.6L4.6 7.6V28.4L20 33.4V36H0Z" />
        {/* The door leaf swings open a little on hover, the only motion the logo has. */}
        <path
          className="site-logo__leaf origin-left scale-x-0 motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-door group-hover/logo:scale-x-55"
          d="M20 2.6 4.5 7.6V28.4L20 33.4Z"
        />
      </svg>
      <span className="site-logo__word" aria-hidden="true">
        {shop.name.slice(1)}
      </span>
    </span>
  );
}
