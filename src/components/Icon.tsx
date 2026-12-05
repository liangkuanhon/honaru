import type { ReactNode } from 'react'

// Line icons on a 24px grid; stroke and colour come from `.icon` in styles.css.
const icons = {
  chevron: <path d="m6 9 6 6 6-6" />,
  heart: <path d="M12 20s-7.5-4.6-7.5-10.2A4.2 4.2 0 0 1 12 7.3a4.2 4.2 0 0 1 7.5 2.5C19.5 15.4 12 20 12 20Z" />,
  house: <path d="M3.5 11 12 4l8.5 7M6 9.5V20h12V9.5M10 20v-5.5h4V20" />,
  plane: (
    <path d="M20.3 3.7c-.9-.9-2.5-.6-3.6.5L13.4 7.5 5.2 5.4 3.7 6.9l6.6 4.1-3.2 3.2H4.6L3.2 15.6l3.3 1.6 1.6 3.3 1.4-1.4v-2.5l3.2-3.2 4.1 6.6 1.5-1.5-2.1-8.2 3.3-3.3c1.1-1.1 1.4-2.7.5-3.6Z" />
  ),
  circles: <path d="M14.5 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0ZM19.5 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0Z" />,
  people: (
    <path d="M12 8a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0ZM2.5 20a6 6 0 0 1 12 0ZM15 4.6a3.5 3.5 0 0 1 0 6.8M16.5 14.2a6 6 0 0 1 5 5.8" />
  ),
  'pin-off': <path d="M12 21s-6-5.6-6-10.5a6 6 0 0 1 12 0C18 15.4 12 21 12 21ZM14 10.5a2 2 0 1 1-4 0 2 2 0 0 1 4 0ZM4 4l16 16" />,
  phone: <path d="M9 2.5h6a2 2 0 0 1 2 2v15a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2v-15a2 2 0 0 1 2-2ZM11 18.5h2" />,
  shirt: <path d="M9 3.5 4 6 2.5 10.5l3 1.5 1-1.5V20.5h11V10.5l1 1.5 3-1.5L20 6l-5-2.5a3 3 0 0 1-6 0Z" />,
  megaphone: <path d="M3.5 10v4h3l8 5V5l-8 5ZM6.5 14l1.5 6h2.5l-1-5.4M18 9.5a3.5 3.5 0 0 1 0 5" />,
  sparkle: <path d="M12 3c.6 4.6 2.4 6.4 7 7-4.6.6-6.4 2.4-7 7-.6-4.6-2.4-6.4-7-7 4.6-.6 6.4-2.4 7-7ZM18.5 15.5c.3 1.9 1 2.7 3 3-2 .3-2.7 1.1-3 3-.3-1.9-1-2.7-3-3 2-.3 2.7-1.1 3-3Z" />,
  x: <path d="M4 4h4.5L20 20h-4.5ZM20 4l-6.6 7.4M4 20l6.6-7.4" />,
  instagram: (
    <path d="M8 3.5h8A4.5 4.5 0 0 1 20.5 8v8a4.5 4.5 0 0 1-4.5 4.5H8A4.5 4.5 0 0 1 3.5 16V8A4.5 4.5 0 0 1 8 3.5ZM15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0ZM17 7h.01" />
  ),
  tiktok: (
    <path d="M13 3.5h3a4.5 4.5 0 0 0 4.5 4.5v3a7.5 7.5 0 0 1-4.5-1.5V15a5.5 5.5 0 1 1-5.5-5.5v3a2.5 2.5 0 1 0 2.5 2.5Z" />
  ),
  youtube: (
    <path d="M6 5.5h12A3.5 3.5 0 0 1 21.5 9v6a3.5 3.5 0 0 1-3.5 3.5H6A3.5 3.5 0 0 1 2.5 15V9A3.5 3.5 0 0 1 6 5.5ZM10 9.2v5.6l5-2.8Z" />
  ),
} satisfies Record<string, ReactNode>

export type IconName = keyof typeof icons

/** A decorative line icon; its meaning comes from the text next to it. */
export function Icon({ name }: { name: IconName }) {
  return (
    <svg className="icon" width={24} height={24} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      {icons[name]}
    </svg>
  )
}
