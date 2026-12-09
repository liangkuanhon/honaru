import { useEffect, useRef, useState, type ReactNode, type RefObject } from 'react'
import { site } from '../content'
import { usePathname, type Path } from '../router'
import { Icon } from './Icon'
import { Brand, Link } from './ui'

/** A link to a route; with a `popup`, hovering or focusing the link also shows that panel; `pill` fills it in the accent. */
type NavItem = { label: string; to: Path; popup?: ReactNode; pill?: boolean }

const startNav: NavItem[] = [
  { label: 'Mission', to: '/mission' },
  { label: 'Pledge', to: '/pledge' },
  { label: 'Creators', to: '/creators' },
]

const endNav: NavItem[] = [
  { label: 'Download', to: '/download', popup: <DownloadQr />, pill: true },
  { label: 'Careers', to: '/careers' },
]

const footerNav: { heading: string; items: NavItem[] }[] = [
  {
    heading: 'Download',
    items: [
      { label: 'Android', to: '/' },
      { label: 'iOS', to: '/' },
    ],
  },
  {
    heading: 'Index',
    items: [
      { label: 'Home', to: '/' },
      { label: 'Mission', to: '/mission' },
      { label: 'Pledge', to: '/pledge' },
      { label: 'Creators', to: '/creators' },
      { label: 'Careers', to: '/careers' },
      { label: 'Contact', to: '/contact' },
    ],
  },
  {
    heading: 'Resources',
    items: [
      { label: 'Rooms', to: '/rooms' },
    ],
  },
  { heading: 'Legal', 
    items: [
      { label: 'Terms', to: '/terms' },
      { label: 'Privacy', to: '/privacy' },
      { label: 'Cookie Policy', to: '/cookies' },
    ],
  },
]

/** Links; a `popup` item also shows its panel on hover or focus (pointer devices only). */
function NavList({ items, className, labelledBy }: { items: NavItem[]; className: string; labelledBy?: string }) {
  return (
    <ul className={className} aria-labelledby={labelledBy}>
      {items.map((item) => (
        <li key={item.label} className={[item.popup && 'nav-popup', item.pill && 'nav-pill'].filter(Boolean).join(' ') || undefined}>
          <Link to={item.to}>{item.label}</Link>
          {item.popup && <div className="nav-popup__panel">{item.popup}</div>}
        </li>
      ))}
    </ul>
  )
}

/** QR code to honaru.com/download, which sends each phone to its own store (pages/Download.tsx). Drawn on ground, so it scans on ink too. */
function DownloadQr() {
  return (
    <>
      <img className="qr" src="/images/download-qr.svg" alt="QR code for honaru.com/download" width="168" height="168" />
      <p className="caption">Scan to download</p>
    </>
  )
}

/** Icon links to the social profiles. */
function SocialLinks() {
  return (
    <ul className="social-links">
      {site.social.map((profile) => (
        <li key={profile.name}>
          <a href={profile.url} target="_blank" rel="noopener noreferrer" aria-label={`${profile.name} (opens in a new tab)`}>
            <Icon name={profile.icon} />
          </a>
        </li>
      ))}
    </ul>
  )
}

/**
 * The `data-tone` (and `data-room`) of the top-level section under the header's bottom edge (a toned
 * card inside a section, like a Room card, doesn't count)
 * (undefined over plain ground), and whether a full-bleed image covers the whole header. Rechecked once per frame
 * while scrolling or resizing, and on every route change.
 */
function useWhatIsUnder(header: RefObject<HTMLElement | null>) {
  const pathname = usePathname()
  const [under, setUnder] = useState<{ tone?: string; room?: string; image: boolean }>({ image: false })

  useEffect(() => {
    let frame = 0
    function update() {
      frame = 0
      const { top: headerTop = 0, bottom: line = 0 } = header.current?.getBoundingClientRect() ?? {}
      const section = Array.from(document.querySelectorAll<HTMLElement>('main > [data-tone], footer[data-tone]')).find((element) => {
        const { top, bottom } = element.getBoundingClientRect()
        return top < line && bottom > line
      })
      const image = Array.from(document.querySelectorAll('main .illustration--image.illustration--bleed')).some((element) => {
        const { top, bottom } = element.getBoundingClientRect()
        return top <= headerTop + 1 && bottom >= line
      })
      const { tone, room } = section?.dataset ?? {}
      setUnder((previous) =>
        previous.tone === tone && previous.room === room && previous.image === image ? previous : { tone, room, image },
      )
    }
    function schedule() {
      frame ||= requestAnimationFrame(update)
    }
    schedule()
    // Images load after the route renders, so check again once each one arrives.
    document.addEventListener('load', schedule, true)
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      document.removeEventListener('load', schedule, true)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [header, pathname])

  return under
}

/** Header (links either side of a centred brand), the page in `<main>`, and an ink footer. */
export function Layout({ children }: { children: ReactNode }) {
  const header = useRef<HTMLElement>(null)
  const { tone, room, image } = useWhatIsUnder(header)
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header" ref={header} data-tone={tone} data-room={room} data-over-image={image || undefined}>
        <nav className="container site-header__bar" aria-label="Main">
          <NavList items={startNav} className="nav-links nav-links--start" />
          <Brand />
          <NavList items={endNav} className="nav-links nav-links--end" />
        </nav>
      </header>
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <footer className="site-footer" data-tone="ink">
        <div className="container site-footer__inner">
          <div className="site-footer__about">
            <Brand />
            <SocialLinks />
            <p className="caption">
              © {new Date().getFullYear()} {site.name}
            </p>
          </div>
          <nav className="site-footer__nav" aria-label="Footer">
            {footerNav.map((group) => (
              <div key={group.heading}>
                <p className="overline" id={`footer-${group.heading.toLowerCase()}`}>
                  {group.heading}
                </p>
                <NavList
                  items={group.items}
                  className="footer-links"
                  labelledBy={`footer-${group.heading.toLowerCase()}`}
                />
              </div>
            ))}
          </nav>
        </div>
      </footer>
    </>
  )
}
