import { useSyncExternalStore } from 'react'

/** Every route in the site. `Link` only accepts these, so a typo is a type error. */
export const paths = ['/', '/mission', '/pledge', '/creators', '/careers', '/rooms', '/contact', '/download', '/privacy', '/terms', '/cookies', '/delete-account', '/child-safety'] as const
export type Path = (typeof paths)[number]

/** The invite token in `/join/<token>`, or null for any other path. The app checks it, not the site. */
export function joinToken(pathname: string): string | null {
  return /^\/join\/([^/]+)$/.exec(pathname)?.[1] ?? null
}

/** The creator code in `/c/<code>`, in capitals, or null for any other path. The app checks it, not the site. */
export function creatorCode(pathname: string): string | null {
  return /^\/c\/([A-Za-z0-9]{3,20})$/.exec(pathname)?.[1].toUpperCase() ?? null
}

const NAVIGATE ='honaru:navigate'

function subscribe(onChange: () => void) {
  window.addEventListener('popstate', onChange)
  window.addEventListener(NAVIGATE, onChange)
  return () => {
    window.removeEventListener('popstate', onChange)
    window.removeEventListener(NAVIGATE, onChange)
  }
}

/** The current pathname without a trailing slash, re-rendering on navigation. */
export function usePathname(): string {
  return useSyncExternalStore(subscribe, () => window.location.pathname.replace(/(.)\/+$/, '$1'))
}

/** Pushes a route onto history and scrolls to the top, like a page load. */
export function navigate(to: Path) {
  if (to !== window.location.pathname) window.history.pushState(null, '', to)
  window.dispatchEvent(new Event(NAVIGATE))
  window.scrollTo(0, 0)
}

/**
 * Glides to a section on the page and moves focus there, without a `#` in the address
 * (owner, 2026-12-09). Reduced motion jumps instead. The section needs `tabIndex={-1}`.
 */
export function scrollToSection(id: string) {
  const section = document.getElementById(id)
  if (!section) return
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  section.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'start' })
  section.focus({ preventScroll: true })
}
