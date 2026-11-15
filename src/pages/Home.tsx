import { ButtonLink, Illustration, Mark, Screen } from '../components/ui'
import { problem, problemTabs, rooms, site } from '../content'

// The track slides left by one set, then restarts. Each slide is a quarter of the viewport
// (styles.css), so one set of the four Rooms fills it; three sets keep the screen full
// while it loops. Keep in step with `carousel` in styles.css (-100% / COPIES).
const COPIES = 3

/**
 * The four Rooms on an endless, slow loop. Copies after the first are hidden from
 * assistive tech; reduced motion turns it into a still, scrollable row.
 */
function RoomsCarousel() {
  return (
    <div className="carousel">
      <ul className="carousel__track" aria-label="Rooms">
        {Array.from({ length: COPIES }, () => rooms).flat().map((room, index) => {
          const copy = index >= rooms.length
          return (
            <li key={index} className="room-slide" data-room={room.id} aria-hidden={copy || undefined}>
              <Illustration icon={room.icon} />
              <h3>{room.label}</h3>
              <p>{room.feeling}</p>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

/** Why Honaru exists, in three screens: belief, a human moment, the Rooms. */
export function Home() {
  // The slogan's last two words ("not tabs.") are the second beat, in the accent.
  const words = site.slogan.split(' ')
  const accent = words.splice(-2).join(' ')

  return (
    <>
      <div className="hero hero--centred container">
        <Mark className="hero__arch" />
        <h1 className="hero__tagline">
          <span>{words.join(' ')}</span> <span className="hero__accent">{accent}</span>
        </h1>
        <p className="lead">{site.belief}</p>
      </div>

      <Screen tone="ink">
        <h2 className="title">Sound familiar?</h2>
        <ul className="tab-chips" aria-hidden="true">
          {problemTabs.map((tab) => (
            <li key={tab}>{tab}</li>
          ))}
        </ul>
        {problem.map((line) => (
          <p key={line} className="statement">
            {line}
          </p>
        ))}
      </Screen>

      <Screen
        bleed={
          <>
            <RoomsCarousel />
            <div className="container rooms-cta">
              <ButtonLink to="/rooms" variant="secondary">Step inside</ButtonLink>
            </div>
          </>
        }
      >
        <h2 className="title">Different people. Different rooms.</h2>
      </Screen>
    </>
  )
}
