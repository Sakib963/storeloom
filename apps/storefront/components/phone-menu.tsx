'use client';

import type { MouseEvent, ReactNode } from 'react';

const menuId = 'site-menu';

interface PhoneMenuProps {
  label: string;
  closeLabel: string;
  children: ReactNode;
}

/**
 * The browser's popover gives focus return, Escape and outside-click closing without a library.
 * Client navigation keeps the page, so a chosen link has to close the menu itself.
 */
export function PhoneMenu({ label, closeLabel, children }: PhoneMenuProps) {
  function closeOnLink(event: MouseEvent<HTMLElement>) {
    if (event.target instanceof Element && event.target.closest('a')) {
      event.currentTarget.hidePopover();
    }
  }

  return (
    <>
      <button
        type="button"
        popoverTarget={menuId}
        aria-label={label}
        className="-ml-2.5 grid size-11 place-items-center md:hidden"
      >
        <svg
          className="size-6 fill-none stroke-current stroke-2"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M4 8h16M4 16h16" />
        </svg>
      </button>
      <div
        id={menuId}
        popover="auto"
        onClick={closeOnLink}
        className="site-menu inset-x-0 top-0 bottom-auto m-0 w-full max-w-none border-b border-line bg-page px-4 pt-2 pb-6 text-ink"
      >
        <button
          type="button"
          popoverTarget={menuId}
          popoverTargetAction="hide"
          className="-ml-2.5 grid size-11 place-items-center"
          aria-label={closeLabel}
        >
          <svg
            className="size-6 fill-none stroke-current stroke-2"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>
        {children}
      </div>
    </>
  );
}
