import type { ReactNode } from 'react'
import type { RoomId } from '../content'
import { Mark } from './ui'

/*
 * The postcard look (Home and /rooms): paper frames with a strip of tape, postage stamps and
 * the drawn scenes. Every colour is a class (`.f-*` fills, `.s-*` strokes in styles.css) on
 * palette tokens; a `data-room` group sets the Room tokens its `.f-accent`, `.f-tint` and
 * `.f-text` read. The scenes are decorative: the words beside them carry the meaning.
 */

/** A paper frame with a strip of tape across its top edge. */
export function Postcard({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div className={['postcard', className].filter(Boolean).join(' ')}>
      <span className="postcard__tape" aria-hidden="true" />
      {children}
    </div>
  )
}

/** A postage stamp: a perforated paper edge round a tinted face (the Room's, from `data-room`). */
export function Stamp({ name, hook, room }: { name: string; hook: string; room?: RoomId }) {
  return (
    <li className="stamp" data-room={room}>
      <div className="stamp__face">
        <h4 className="stamp__name">{name}</h4>
        <p>{hook}</p>
      </div>
    </li>
  )
}

/** A heading in two beats: the plain words, then `accent` (the text's last words) in italic. */
export function Beats({ text, accent }: { text: string; accent: string }) {
  const plain = text.endsWith(accent) ? text.slice(0, -accent.length).trimEnd() : text
  return (
    <>
      {plain} <em>{accent}</em>
    </>
  )
}

/** The first screen of a postcard page: an italic label, the h1 in two beats, the belief, then any extras. */
export function PageHero({ label, title, accent, lead, children }: { label: string; title: string; accent: string; lead: string; children?: ReactNode }) {
  return (
    <section className="container page-hero" aria-labelledby="page-title">
      <p className="serif-label">{label}</p>
      <h1 id="page-title" className="display display--page">
        <Beats text={title} accent={accent} />
      </h1>
      <p className="belief">{lead}</p>
      {children}
    </section>
  )
}

/** A Night panel with an arched top and the mark: the promise, the rules, the closing asks. */
export function ArchPanel({ id, label, labelledBy, children }: { id?: string; label?: string; labelledBy: string; children: ReactNode }) {
  return (
    <section id={id} className={id ? 'container arch-section scroll-target' : 'container arch-section'} tabIndex={id ? -1 : undefined} aria-labelledby={labelledBy}>
      <div className="arch-panel" data-tone="night">
        <Mark className="arch-panel__mark" />
        {label && <p className="serif-label">{label}</p>}
        {children}
      </div>
    </section>
  )
}

/** Mission: six tabs on dotted lines, all drifting into one home. */
export function TabsArt() {
  const tabs: [string, RoomId, number, number, number][] = [
    ['Messages', 'couple', -8, 60, 40],
    ['Photos', 'family', 6, 250, 10],
    ['The calendar', 'friends', -4, 440, 60],
    ['The bill', 'travel', 9, 80, 190],
    ['Where everyone is', 'couple', -6, 300, 170],
    ['Little things', 'friends', 5, 500, 200],
  ]
  return (
    <svg className="art tabs-art" viewBox="0 0 1200 360" aria-hidden="true" focusable="false">
      {tabs.map(([, , , x, y]) => (
        <path key={`${x}-${y}`} className="f-none s-night" d={`M${x + 85} ${y + 80} Q ${(x + 1015) / 2} ${y + 200} 930 210`} strokeWidth="1.5" strokeDasharray="2 8" strokeLinecap="round" />
      ))}
      {tabs.map(([name, room, tilt, x, y]) => {
        const width = Math.max(170, name.length * 11 + 44)
        return (
          <g key={name} data-room={room} transform={`rotate(${tilt} ${x + 80} ${y + 40})`}>
            <rect className="f-paper s-faint" x={x} y={y} width={width} height="78" />
            <rect className="f-tint" x={x + 10} y={y + 10} width={width - 20} height="58" />
            <text className="serif f-text" x={x + 22} y={y + 46} fontSize="22">
              {name}
            </text>
          </g>
        )
      })}
      <g transform="rotate(3 1000 200)">
        <rect className="f-paper s-faint" x="880" y="90" width="250" height="230" />
        <rect className="f-night" x="895" y="105" width="220" height="160" />
        {(['couple', 'family', 'friends', 'travel'] as RoomId[]).map((room, i) => (
          <g key={room} data-room={room}>
            <rect className="f-accent" x={915 + i * 50} y="150" width="34" height="34" rx="6" />
          </g>
        ))}
        <text className="serif f-night" x="898" y="300" fontSize="22">
          one home, a Room each
        </text>
        <rect className="f-glow" x="965" y="78" width="80" height="24" opacity="0.8" />
      </g>
    </svg>
  )
}

/** Mission: chat bubbles thinning out into one calm line. */
export function BubblesArt() {
  const bubbles: [number, RoomId][] = [
    [300, 'couple'],
    [220, 'friends'],
    [340, 'family'],
    [180, 'travel'],
    [260, 'couple'],
    [150, 'friends'],
    [200, 'family'],
  ]
  const end = 30 + bubbles.length * 52
  return (
    <svg className="art" viewBox={`0 0 460 ${end + 70}`} aria-hidden="true" focusable="false">
      {bubbles.map(([width, room], i) => (
        <g key={i} data-room={room}>
          <rect className="f-tint" x={i % 2 === 0 ? 40 : 420 - width} y={30 + i * 52} width={width} height="40" rx="20" opacity={(1 - i * 0.12).toFixed(2)} />
        </g>
      ))}
      <path className="f-none s-night" d={`M60 ${end + 30} C 160 ${end + 10}, 280 ${end + 50}, 400 ${end + 30}`} strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}

/** Pledge: a one-way ticket home, on a flight path. */
export function TicketArt() {
  return (
    <svg className="art ticket-art" viewBox="0 0 900 300" aria-hidden="true" focusable="false">
      <path className="f-none s-night" d="M80 250 Q450 -40 820 200" strokeWidth="2" strokeDasharray="2 10" strokeLinecap="round" />
      <g transform="rotate(-4 450 170)">
        <rect className="f-paper s-faint" x="200" y="80" width="500" height="190" rx="14" />
        <path className="f-night" d="M214 80 H686 A14 14 0 0 1 700 94 V134 H200 V94 A14 14 0 0 1 214 80 Z" />
        <text className="f-glow caps" x="228" y="115" fontSize="15">
          ONE WAY
        </text>
        <text className="f-ink heading" x="228" y="196" fontSize="44">
          To: home
        </text>
        <text className="serif f-night" x="228" y="240" fontSize="22">
          Seat: at the table
        </text>
        <path className="s-ink-soft" d="M560 140 V262" strokeWidth="2" strokeDasharray="4 6" />
        {Array.from({ length: 11 }, (_, i) => (
          <rect key={i} className="f-ink" x={585 + i * 9} y="160" width={i % 3 ? 3 : 5} height="80" opacity="0.7" />
        ))}
        <g data-room="couple">
          <rect className="f-accent" x="410" y="68" width="90" height="26" opacity="0.7" />
        </g>
      </g>
      <g data-room="travel">
        <circle className="f-accent" cx="80" cy="250" r="9" />
      </g>
      <g data-room="couple">
        <circle className="f-accent" cx="820" cy="200" r="9" />
      </g>
    </svg>
  )
}

/** Creators: four short videos, one for each kind of Room. */
export function PostsArt() {
  const posts: [number, number, RoomId, string][] = [
    [60, -8, 'couple', 'our first flat'],
    [260, -2, 'family', "Sunday at Mum's"],
    [460, 4, 'friends', 'the group, finally'],
    [660, 9, 'travel', 'Lisbon, day four'],
  ]
  return (
    <svg className="art posts-art" viewBox="0 0 900 390" aria-hidden="true" focusable="false">
      {posts.map(([x, tilt, room, caption]) => (
        <g key={room} data-room={room} transform={`rotate(${tilt} ${x + 100} 200)`}>
          <rect className="f-paper s-faint" x={x} y="30" width="200" height="330" rx="18" />
          <rect className="f-tint" x={x + 12} y="42" width="176" height="250" rx="10" />
          <circle className="f-accent" cx={x + 100} cy="150" r="42" />
          <path className="f-paper" d={`M${x + 90} 136 l24 14 l-24 14 z`} />
          <text className="serif f-text" x={x + 16} y="326" fontSize="20">
            {caption}
          </text>
        </g>
      ))}
      <rect className="f-glow" x="335" y="18" width="80" height="24" opacity="0.8" transform="rotate(-2 375 30)" />
    </svg>
  )
}

/** Home's hero: four Room snapshots pinned along a dotted flight path. */
export function HeroArt() {
  return (
    <svg className="art hero-art" viewBox="0 0 1360 800" aria-hidden="true" focusable="false">
      <path className="f-none s-night" d="M60 520 Q680 -120 1300 470" strokeWidth="2" strokeDasharray="2 10" strokeLinecap="round" />
      <path className="f-ground s-night" d="M1290 452 l40 22 l-46 6 z" strokeWidth="2" strokeLinejoin="round" />
      <g data-room="couple" transform="rotate(-10 170 330)">
        <rect className="f-paper s-faint" x="80" y="230" width="190" height="215" />
        <rect className="f-tint" x="94" y="244" width="162" height="150" />
        <circle className="f-ground" cx="140" cy="300" r="30" />
        <path className="s-text" d="M140 300 V280 M140 300 L156 308" strokeWidth="3" strokeLinecap="round" />
        <circle className="f-accent" cx="210" cy="300" r="30" />
        <path className="s-text" d="M210 300 V280 M210 300 L194 292" strokeWidth="3" strokeLinecap="round" />
        <text className="serif f-text" x="98" y="425" fontSize="18">she made it home</text>
        <rect className="f-glow" x="140" y="218" width="76" height="22" opacity="0.8" />
      </g>
      <g data-room="family" transform="rotate(6 470 160)">
        <rect className="f-paper s-faint" x="380" y="60" width="190" height="215" />
        <rect className="f-tint" x="394" y="74" width="162" height="150" />
        <text className="serif f-accent" x="475" y="190" fontSize="110" textAnchor="middle">12</text>
        <text className="serif f-text" x="398" y="255" fontSize="18">days to the next hello</text>
      </g>
      <g data-room="friends" transform="rotate(-5 890 150)">
        <rect className="f-paper s-faint" x="800" y="50" width="190" height="215" />
        <rect className="f-night" x="814" y="64" width="162" height="150" />
        <circle className="f-glow" cx="895" cy="139" r="34" />
        <circle className="f-glow" cx="850" cy="90" r="2" />
        <circle className="f-glow" cx="950" cy="100" r="1.5" />
        <text className="serif f-text" x="818" y="245" fontSize="16">Friday, all six of us</text>
        <g data-room="couple">
          <rect className="f-accent" x="860" y="38" width="76" height="22" opacity="0.6" />
        </g>
      </g>
      <g data-room="travel" transform="rotate(9 1180 300)">
        <rect className="f-paper s-faint" x="1090" y="200" width="190" height="215" />
        <rect className="f-tint" x="1104" y="214" width="162" height="150" />
        <path className="f-accent" d="M1104 364 L1160 290 L1195 330 L1220 305 L1266 364 Z" />
        <text className="serif f-text" x="1108" y="395" fontSize="18">day four, somewhere</text>
      </g>
    </svg>
  )
}

/** Three snapshots in a fanned stack, today's on top. */
export function AlbumArt() {
  return (
    <svg className="art album-art" viewBox="0 0 420 380" aria-hidden="true" focusable="false">
      <g data-room="couple" transform="rotate(-12 210 200)">
        <rect className="f-tint s-faint" x="90" y="60" width="240" height="280" />
      </g>
      <g data-room="family" transform="rotate(-4 210 200)">
        <rect className="f-tint s-faint" x="90" y="60" width="240" height="280" />
      </g>
      <g data-room="friends" transform="rotate(5 210 200)">
        <rect className="f-paper s-faint" x="90" y="60" width="240" height="280" />
        <rect className="f-tint" x="108" y="78" width="204" height="190" />
        <circle className="f-glow" cx="210" cy="173" r="48" />
        <text className="serif f-ink" x="112" y="310" fontSize="22">today, 9:41</text>
      </g>
    </svg>
  )
}

/** A month of days as tinted squares, today in Night, tomorrow still empty. */
export function VaultStrip() {
  const rooms: RoomId[] = ['couple', 'family', 'friends', 'travel', 'couple', 'family', 'couple', 'friends', 'travel', 'family', 'couple', 'friends']
  return (
    <svg className="art vault-strip" viewBox="0 0 1000 150" aria-hidden="true" focusable="false">
      {rooms.map((room, index) => (
        <g key={index} data-room={room}>
          <rect className="f-tint" x={index * 72} y="20" width="58" height="72" rx="6" />
        </g>
      ))}
      <rect className="f-night" x="864" y="10" width="72" height="92" rx="8" transform="rotate(4 900 56)" />
      <rect className="f-none s-ink-soft" x="948" y="20" width="52" height="72" rx="6" strokeDasharray="4 4" />
      <text className="serif f-night" x="872" y="134" fontSize="20">today</text>
    </svg>
  )
}

/** The stamp on the back of the "every Room" postcard: a moon over a hill, at night. */
export function NightStamp() {
  return (
    <svg className="art night-stamp" viewBox="0 0 100 120" aria-hidden="true" focusable="false">
      <rect className="f-night" width="100" height="120" />
      <circle className="f-glow" cx="70" cy="34" r="14" />
      <circle className="f-night" cx="76" cy="30" r="12" />
      <path className="f-purple" d="M0 120 V92 Q50 74 100 92 V120 Z" />
    </svg>
  )
}

/** A Room's own scene: the tool that says the most about it. */
export function RoomArt({ id }: { id: RoomId }) {
  return (
    <svg className="art room-art" viewBox="0 0 450 320" data-room={id} aria-hidden="true" focusable="false">
      <rect className="f-tint" width="450" height="320" />
      {roomScenes[id]}
    </svg>
  )
}

const bars = (x: number, heights: number[], gap: number, mid: number) =>
  heights.map((h, i) => <path key={i} d={`M${x + i * gap} ${mid - h / 2} v${h}`} />)

const roomScenes: Record<RoomId, ReactNode> = {
  // Question of the day: two sealed answers, one opening at midnight.
  couple: (
    <>
      <rect className="f-text" x="30" y="28" width="390" height="100" rx="14" />
      <text className="f-tint caps" x="52" y="62" fontSize="13">{"TODAY'S QUESTION"}</text>
      <text className="serif f-ground" x="52" y="100" fontSize="24">{"What's a small thing I do that you love?"}</text>
      <g transform="rotate(-4 120 225)">
        <rect className="f-ground" x="40" y="160" width="170" height="110" />
        <path className="f-none s-accent" d="M40 160 L125 220 L210 160" strokeWidth="2" />
        <text className="f-text" x="56" y="256" fontSize="15">Yours · sent</text>
      </g>
      <g transform="rotate(5 320 225)">
        <rect className="f-ground" x="235" y="160" width="170" height="110" />
        <path className="f-none s-accent" d="M235 160 L320 220 L405 160" strokeWidth="2" />
        <circle className="f-night" cx="320" cy="214" r="12" />
        <text className="f-text" x="246" y="256" fontSize="15">{"Mei's · opens at 00:00"}</text>
      </g>
    </>
  ),
  // Family stories and recipes: an open book.
  family: (
    <>
      <path className="f-ground s-accent" d="M40 50 Q130 30 225 56 Q320 30 410 50 V290 Q320 270 225 296 Q130 270 40 290 Z" strokeWidth="2" />
      <path className="s-accent" d="M225 56 V296" strokeWidth="2" />
      <text className="f-text caps" x="64" y="100" fontSize="12">THIS WEEK</text>
      <text className="serif f-ink" x="64" y="132" fontSize="22">How did you</text>
      <text className="serif f-ink" x="64" y="158" fontSize="22">two meet?</text>
      <circle className="f-night" cx="78" cy="214" r="16" />
      <path className="f-ground" d="M73 206 l12 8 l-12 8 z" />
      <g className="s-text" strokeWidth="3" strokeLinecap="round">
        {bars(104, [8, 24, 36, 16, 32, 20, 12, 28, 14], 10, 214)}
      </g>
      <text className="f-text" x="104" y="252" fontSize="13">Grandpa · 4:12</text>
      <text className="f-text caps" x="250" y="100" fontSize="12">RECIPES</text>
      <text className="serif f-ink" x="250" y="134" fontSize="22">{"Grandma's laksa"}</text>
      <text className="f-text" x="250" y="170" fontSize="14">400g rice noodles</text>
      <text className="f-text" x="250" y="194" fontSize="14">2 tbsp laksa paste</text>
      <text className="f-text" x="250" y="218" fontSize="14">Coconut milk</text>
      <rect className="f-accent" x="250" y="230" width="120" height="28" rx="14" />
      <text className="f-ink" x="310" y="249" fontSize="13" textAnchor="middle">Add to list</text>
    </>
  ),
  // Most likely to: the votes are in.
  friends: (
    <>
      <rect className="f-text" x="30" y="28" width="390" height="96" rx="14" />
      <text className="f-tint caps" x="52" y="60" fontSize="13">MOST LIKELY TO</text>
      <text className="serif f-ground" x="52" y="96" fontSize="21">miss the flight for one more snack</text>
      <g textAnchor="middle" fontSize="14">
        <circle className="f-ground" cx="90" cy="190" r="34" />
        <text className="f-text" x="90" y="196">Sam</text>
        <text className="f-text" x="90" y="250">1 vote</text>
        <circle className="f-night" cx="225" cy="190" r="40" />
        <text className="f-ground" x="225" y="196">Jo</text>
        <g data-room="family">
          <path className="f-accent" d="M205 140 l8 -18 l12 12 l12 -12 l8 18 z" />
        </g>
        <text className="f-text" x="225" y="252">3 votes</text>
        <circle className="f-ground" cx="360" cy="190" r="34" />
        <text className="f-text" x="360" y="196">Ana</text>
        <text className="f-text" x="360" y="250">0 votes</text>
      </g>
      <text className="serif f-text" x="30" y="296" fontSize="18">Jo earns the title. Again.</text>
    </>
  ),
  // Trip bingo: a full line.
  travel: (
    <>
      <text className="f-text caps" x="30" y="44" fontSize="13">TRIP BINGO · LISBON</text>
      {Array.from({ length: 25 }, (_, i) => {
        const row = Math.floor(i / 5)
        const fill = row === 2 ? 'f-night' : i % 3 === 0 ? 'f-accent' : 'f-ground'
        return <rect key={i} className={fill} x={30 + (i % 5) * 48} y={60 + row * 48} width="42" height="42" rx="6" />
      })}
      <text className="serif f-ink" x="290" y="104" fontSize="30">Bingo.</text>
      <text className="f-text" x="290" y="134" fontSize="14">Ana found</text>
      <text className="f-text" x="290" y="154" fontSize="14">the last square:</text>
      <text className="f-text" x="290" y="174" fontSize="14">a tram at sunset.</text>
      <path className="f-none s-text" d="M290 220 C 320 190, 360 250, 410 200" strokeWidth="2" strokeDasharray="2 7" strokeLinecap="round" />
      <g data-room="couple">
        <circle className="f-accent" cx="290" cy="220" r="7" />
      </g>
      <circle className="f-accent s-text" cx="410" cy="200" r="7" strokeWidth="2" />
    </>
  ),
}
