import { AlbumArt, HeroArt, NightStamp, Postcard, RoomArt, Stamp, VaultStrip } from '../components/Postcards'
import { ButtonLink, Mark, StorePills } from '../components/ui'
import { everyRoom, home, rooms, site } from '../content'

/** A heading in two beats: the plain words, then the italic accent. */
function TwoBeats({ title, accent }: { title: string; accent: string }) {
  return (
    <>
      {title} <em>{accent}</em>
    </>
  )
}

/**
 * The home page (owner-approved design, 2026-12-09): the slogan over snapshots of the four
 * Rooms, what Honaru is, every Room's tools as stamps, what every Room has, the Vault, the
 * promise and the ask.
 */
export function Home() {
  // "People, not tabs." in two beats: "not tabs." is the italic accent.
  const words = site.slogan.split(' ')
  const accent = words.splice(-2).join(' ')

  return (
    <>
      <section className="home-hero" aria-labelledby="home-title">
        <HeroArt />
        <div className="home-hero__words">
          <h1 id="home-title" className="display">
            {words.join(' ')}
            <br />
            <em>{accent}</em>
          </h1>
          <p className="belief">{site.belief}</p>
        </div>
      </section>

      <section className="container album" aria-labelledby="album-title">
        <div className="album__words">
          <h2 id="album-title" className="display-2">
            <TwoBeats title={home.album.title} accent={home.album.accent} />
          </h2>
          <p className="lead">{home.album.text}</p>
        </div>
        <AlbumArt />
      </section>

      <section className="furnished" data-tone="paper" aria-labelledby="furnished-title">
        <div className="container furnished__inner">
          <header className="intro">
            <p className="serif-label">{home.furnished.label}</p>
            <h2 id="furnished-title" className="display-2">
              <TwoBeats title={home.furnished.title} accent={home.furnished.accent} />
            </h2>
            <p className="lead">{home.furnished.lead}</p>
            <ButtonLink to="/rooms">
              {home.furnished.cta}
            </ButtonLink>
          </header>

          {rooms.map((room) => (
            <article key={room.id} className="room-spread" data-room={room.id} aria-labelledby={`stamps-${room.id}`}>
              <div className="room-spread__head">
                <Postcard className="room-postcard">
                  <RoomArt id={room.id} />
                </Postcard>
                <div className="room-spread__words">
                  <p className="serif-label serif-label--room">
                    {room.label} · {room.audience}
                  </p>
                  <h3 id={`stamps-${room.id}`} className="display-3">
                    {room.title}
                  </h3>
                  <p className="lead">{room.lead}</p>
                </div>
              </div>
              <ul className="stamps" aria-label={`${room.label} tools`}>
                {room.stamps.map((tool) => (
                  <Stamp key={tool.name} {...tool} />
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="container every" aria-labelledby="every-title">
        <Postcard className="postcard-back">
          <div className="postcard-back__message">
            <p className="serif-label">{home.everyRoom.label}</p>
            <h2 id="every-title" className="display-3">
              {home.everyRoom.title}
            </h2>
            <dl className="every__list">
              {everyRoom.map((item) => (
                <div key={item.name}>
                  <dt>{item.name}</dt>
                  <dd>{item.short}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="postcard-back__address" aria-hidden="true">
            <span className="postcard-back__stamp">
              <NightStamp />
            </span>
            <ul>
              {home.everyRoom.address.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
        </Postcard>
      </section>

      <section className="container vault" aria-labelledby="vault-title">
        <p className="serif-label">{home.vault.label}</p>
        <h2 id="vault-title" className="display-2">
          {home.vault.title}
          <br />
          <em>{home.vault.accent}</em>
        </h2>
        <VaultStrip />
        <p className="lead">{home.vault.text}</p>
      </section>

      <section className="container" aria-labelledby="promise-title">
        <div className="arch-panel" data-tone="night">
          <Mark className="arch-panel__mark" />
          <h2 id="promise-title" className="display-2">
            <TwoBeats title={home.promise.title} accent={home.promise.accent} />
          </h2>
          <p className="lead">{home.promise.text}</p>
        </div>
      </section>

      <section className="container ask" aria-labelledby="ask-title">
        <h2 id="ask-title" className="display-2">
          <TwoBeats title={home.close.title} accent={home.close.accent} />
        </h2>
        <StorePills />
      </section>
    </>
  )
}
