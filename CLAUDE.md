# CLAUDE.md - Honaru web

> Rules for AI-assisted work here. `DESIGN.md` covers the brand, audience and copy; this
> file covers code and workflow. Update both when the structure changes.

## What this is

Only the Honaru landing page. The Rooms (Couple, Family, Friends, Travel) live in the
mobile app; never build app features, sign-in or per-Room pages here.

Owner direction (2026-10-17), which overrides DESIGN.md where they differ:

- **Refined, playful and clear about what Honaru does** (owner, 2026-12-09, Locket and
  Splitwise as references): drawn postcards, tape and stamps, never blocky card grids.
  Home and `/rooms` follow the approved "Postcards" artboards (DESIGN.md §4); the hero
  is only the slogan and the belief.
- Header: Mission, Pledge and Creators on the left, brand centred, Download and Careers on the
  right (Download is a Night pill linking to `/download` with a QR hover card). Footer (ink): brand, X / Instagram /
  TikTok / YouTube icons and copyright on the left; Index and Legal links on the right.
- **Brand Kit v6 (2026-11-07; the kit and its logo files live in the app repo).** Ground
  #FAF8F5 background, ink #17151C text, Night #2F2560 for buttons, links and focus
  (Purple Light on ink; owner, 2026-12-09: Honaru Purple #4A3A8C is only in the logo). Couple is Rose, Family Marigold, Friends Myosotis, Travel Sage,
  each an accent, a tint and a text shade (DESIGN.md). There is one logo: two arches with
  Night in the overlap on ground (Purple on ink), never a Room colour, and the outlined
  Newsreader wordmark from the kit. No greys beyond the 12% ink line, no status colours;
  no dark theme (`prefers-color-scheme: dark`).
- **Newsreader for headings (h1-h3), DM Sans for everything else.** Both self-hosted with
  `font-display: block` and no system-font stack, so every device renders the same faces.
- **Real routes** (`/about`, `/journal`, …) defined in TypeScript, not `#section` links.
- **React components, not repeated markup.** One `index.html`; pages compose shared components.
- **As few files and folders as possible.** No folder for a single file; no docs/,
  scripts/ or per-page HTML.

## Structure

```text
index.html              the only HTML file
STORY.md                background for copy: what Honaru is, who it's for, the voice
public/                 _headers, favicon.png, Newsreader (+ italic) + DM Sans (woff2), og.png
src/
├── main.tsx            mounts <App />
├── App.tsx             route table: Record<Path, { title, page }>
├── router.ts           paths, usePathname(), navigate()
├── content.ts          all copy and data (belief, Rooms, reviews, mission, pledge, stores)
├── styles.css          tokens and every style
├── components/
│   ├── ui.tsx          Link, ButtonLink, EmailButton, EmailLink, Page, Mark, Logo, Brand,
│   │                   StoreBadges, GetApp, StorePills,
│   │                   PolicyPage
│   ├── Postcards.tsx   Postcard, Stamp, Beats, PageHero, ArchPanel and the drawn scenes
│   ├── Layout.tsx      header, <main>, footer
│   ├── forms.tsx       NewsletterForm, CreatorForm (useForm hook, Field)
│   └── Icon.tsx        line icons
└── pages/              Home, Mission, Pledge, Creators, Careers, Rooms, Contact, Download, Join,
                        Privacy, Terms, Cookies, DeleteAccount, ChildSafety, NotFound
```

## Routing

- Add a route by appending to `paths` in `router.ts`; `App.tsx` then fails to compile
  until the route has a page in `routes`. `Link` only accepts a `Path`, so broken
  internal links are type errors.
- Internal links use `Link` or `ButtonLink`, never a bare `<a href="/...">`.
- Cloudflare Pages serves `index.html` for unknown paths (there is no `404.html`); the
  router shows `NotFound`.
- No router library; keep `router.ts` small.

## Commands and validation

```bash
yarn install
yarn dev
yarn lint && yarn build    # both must pass before reporting work done
```

- Yarn 4 via Corepack (`packageManager` in `package.json`). If `yarn --version` prints
  1.x, use `corepack yarn` or run `corepack enable`. Never use npm or commit a
  `package-lock.json`.
- No test runner yet. For visual changes, check `yarn dev` at 360px, 768px and 1120px and
  with reduced motion. If you could not look, say so.

## Design rules

- Colours: the palette lives once in `:root` (`--ground`, `--ink`, `--purple*` including
  `--purple-night`, `--paper`, `--rose*`, `--marigold*`, `--myosotis*`, `--sage*`); do not add to it.
  Components use the role tokens `--bg`, `--fg`, `--accent`, `--on-accent`, `--selection`,
  `--line`, `--mark-left`, `--mark-right`, `--mark-overlap` and `--room-accent`,
  `--room-tint`, `--room-accent-text`, never raw colours or hex, so they work on both tones
  and in every Room. `data-room={room.id}` sets the Room tokens, keyed by `RoomId` in
  `content.ts` (default Rose, only as a default); never key colours off a label. No gradients, shadows or blur; tints
  only as a Room wash, never as general
  panels; separate things with space, not boxes. Radius 12px (buttons fully round; postcards, stamps and
  notes are square paper); 1px borders.
- Page looks (owner-approved artboards, 2026-12-09): Home, `/rooms`, Mission, Pledge,
  Creators and Careers use the Postcards look (`PageHero`, `Postcard`, `Stamp`, taped notes,
  `ArchPanel`, drawn scenes in `Postcards.tsx`), each in its own way. Legal pages
  (`PolicyPage`, `/cookies`) get a light touch only: the display title with an italic last
  word, contents on a taped card, the short version in a white panel, plain text otherwise.
  Contact puts each inbox on a taped postcard with a Room-tinted stamp, addressed to its email.
- Tones: pages are ground, with `data-tone="paper"` (white) screens and Night arch panels
  (`data-tone="night"`, accent Purple Glow); the footer is ink (`data-tone="ink"`). The
  sticky header takes the tone of the top-level section beneath it, and turns transparent
  while a full-bleed image covers it (`useWhatIsUnder` in `Layout.tsx`). `data-tone="room"`
  (a Room's tint as a whole screen) is kept in the stylesheet; no page uses it now.
- Contrast (checked 2026-12-09): ink and ground are 17:1; Night on ground 12.7:1, ground and
  Purple Glow on Night 12.7:1 and 7.2:1, Purple
  Light on ink 6.9:1 (Purple on ink is 2.0:1, never). Each accent-text shade is 7.5:1+ on
  its tint and 8.5:1+ on ground. Room accents are only 1.7-1.8:1 on ground: fills, frames
  and the logo's overlap only, never text or focus rings (use the accent-text shade). Errors are shown without colour: a
  2px outline on the field and the message in text.
- Fonts via `--font-heading` and `--font-body` only. DM Sans runs 300-600 (use 600
  where DESIGN.md says Bold). Newsreader runs 200-800 with an optical-size axis;
  headings use 500; the display headings on Home and `/rooms` use 400 and end on the
  self-hosted italic in the accent.
- Motion: the header's colour easing between tones, hover colour changes, and on `/rooms`
  the door postcards (hover or focus lifts the card, swings the door open and lights the
  doorway; a click glides to that Room with `scrollIntoView`, never a `#` in the address).
  No scroll-triggered effects or carousels. Reduced motion stops all of it and turns the
  glide into a jump.
- Imagery: no stock photos. Pictures are inline SVG scenes in `Postcards.tsx`, coloured
  only through `.f-*` / `.s-*` classes on tokens, `aria-hidden` (the words carry the meaning). Room accents appear only inside a Room.
- Logo: `Mark` draws the kit's arches (fills from `--mark-left`, `--mark-right`,
  `--mark-overlap`; `mono` for one colour, with a thin gap at the overlap); `Logo` is the
  lockup with the kit's outlined wordmark, and `Brand` links it home. The paths are copied
  from the kit's `honaru-logo.svg`. Never recolour, stretch or swap the arches, put a Room
  colour in the mark, or retype the wordmark.
- Accessibility: one `h1` per page (`Page` or the hero provides it), visible labels,
  errors linked with `aria-describedby`, outcomes in a `role="status"` region, 44px touch
  targets.
- No `style={...}`: the CSP in `public/_headers` blocks inline styles.

## Content rules

- Read `STORY.md` before writing any body text (leads, paragraphs, statements). It is
  background on what Honaru is, who it's for and how the copy should feel; it does not
  decide pages, sections or features (this file does).
- Copy lives in `src/content.ts`. Voice: punchy, modern and unconventional (DESIGN.md §7
  has the reference line); British spelling, no exclamation marks, never "revolutionise",
  "seamless" or "all-in-one".
- Reviews are real, quoted with permission, or stay as placeholders.
- Home and `/rooms` copy (`home`, `rooms`, `sharedTools`, `everyRoom`, `roomsPage`) says what each
  tool really does, as the app repo's `docs/features` has it; no tiers or prices.
  Mission: the mission over six tabs drifting into one home, the people and "So why are
  they spread across six apps?", why we exist (paper screen, beside chat bubbles thinning
  to one line), two numbered promises on taped notes, "how we decide" in a Night arch, then
  "Honaru started with a real reason" linking to the founder's story on `/pledge`. The promises (one Room
  per relationship, never selling data) are the owner's commitments; do not soften or add to them.
- Pledge follows the owner's rewrite (2026-10-17): "Giving back" hero over a ticket home,
  why this matters (the founder's own words, never written for them) as a letter, the belief,
  what we promise in a Night arch, closing. No
  reporting section until giving back has actually started. Never commit to a percentage: each year a few people far from home are
  chosen. The draft marker was removed by the owner (2026-11-15); recipients are
  named only with their permission.
- Creators: hero with Apply over four drawn posts, the two intro questions on postcards, perks as stamps (a
  portfolio, lifetime Purple+, earn alongside us, merch, featured on socials, and more), the terms
  in the open (owner, 2026-12-07: Archivist 30% for 1-15 paying members, Keeper 45% for 16-50,
  Custodian 60% from 51 plus the Custodian pool, funded by a portion of Honaru's total subscription
  proceeds and split equally among all Custodians (no pool percentage named); a worked example after store fees and tax; payouts (owner, 2026-12-07: paid once the balance of closed months reaches US$100, carried over until then); refunds (off the balance); all as the app repo's
  `docs/features/creators.md` has them, and changed only when the app changes; tiers as stamps growing to a Night Custodian, the example as a receipt), who we're looking for, the FAQ on a postcard (one question open at a time, under a chevron), and a Night arch with the three
  steps and `CreatorForm` (handles, preferred code, email) on paper. The agreement is sent only after
  approval: never host or link it here.
- Careers: hero, who we hope to meet (tinted taped notes), how we work on the back of a
  postcard (with a button to `/mission`), open roles as an empty dashed card, a Night arch closing. The traits we look for are the owner's (2026-10-25): empathetic, high
  agency, strong ownership.
- The header's Download links to `/download` and shows a "Scan to download" QR card on hover or
  focus (pointer devices only). The QR (`public/images/download-qr.svg`: every module and corner drawn as an arch like
  the mark's, the Honaru mark in the middle, level H so it reads through it; owner, 2026-12-02)
  encodes `https://honaru.com/download`; `/download` sends iPhones and iPads to the App Store and
  everything else to Google Play (owner, 2026-12-02), and tells iPhones "coming soon" while
  the App Store URL is `null`. Regenerate the QR only if that link changes.
- Never invent achievements, numbers, quotes, partners, platforms, dates or legal text.
  Unconfirmed values are `[bracketed]` and stay visible; `EmailLink` refuses to link a
  placeholder address.
- Legal pages (`/privacy`, `/terms`, `/delete-account`, `/child-safety`) describe what the
  app in the app repo actually does and change when it does; never promise anything unbuilt.
  The owner is the individual publisher for now (`publisher` in `content.ts`). They name no
  database country (owner, 2026-11-09), and only media is with Cloudflare, not all data.
  Purchases are non-refundable and liability is excluded as far as the law allows (keep the
  carve-outs); App Store Connect uses Apple's Standard EULA, as there's no address or phone.
- Waitlist mode: while both store URLs are `null`, `GetApp` shows the waitlist form and "Launching first in Singapore" instead of
  store badges. No page renders it at the moment.

## Forms

- The waitlist form posts JSON to `VITE_NEWSLETTER_ENDPOINT`. Unset, dev fakes success
  and production shows "email us instead"; never report success for data that went
  nowhere.
- The creator application posts nowhere (owner, 2026-12-05): submitting opens the
  visitor's email app with the details filled in (to hello@), and the status says so,
  never "received". No endpoint or form service for it.
- `/contact` has no form (owner, 2026-10-25): support@, careers@ and hello@ for
  everything else, from `contact` in `content.ts`.
- A honeypot field filters bots. Adding a form service adds a vendor: flag it, and add its
  origin to `connect-src` in `public/_headers`.

## Constraints and safety

- Cost close to $0: Cloudflare Pages free tier, no paid services, no third-party scripts,
  fonts or analytics. Flag anything that adds a vendor or a monthly fee.
- Never read, print or commit `.env`. Every variable is public (`VITE_*`); never add a
  secret.
- Stage files by explicit path and check `git status` for env files before committing.
- Commits: `type(scope): imperative summary` (≤72 chars). Types: feat, fix, chore,
  refactor, docs, style.

## TODO

- [ ] Domain: set `VITE_SITE_URL` and replace `hello@[domain]` in `content.ts`.
- [ ] App Store URL once listed, and the official badge artwork.
- [ ] Choose a form backend and set the endpoints.
- [ ] Real reviews, social profile URLs (now google.com placeholders).
- [ ] Founder's story and photo, pledge details, careers copy and legal text.
