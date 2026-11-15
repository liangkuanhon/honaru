import { Icon } from '../components/Icon'
import { AppCard, ButtonLink, CardGrid, Illustration, Screen } from '../components/ui'
import { mission } from '../content'

/** A manifesto: the mission, why we exist, numbered promises, how we decide, then the person behind it. */
export function Mission() {
  return (
    <>
      <Screen>
        <p className="overline">{mission.label}</p>
        <h1 className="hero__tagline">{mission.title}</h1>
        <p className="lead">{mission.lead}</p>
      </Screen>

      <Screen tone="ink">
        <p className="statement">{mission.story.lines}</p>
      </Screen>

      <Screen>
        <h2 className="title">{mission.reason.quote}</h2>
        <p className="lead">{mission.reason.lines}</p>
      </Screen>

      <Screen tone="ink">
        <div className="split">
          <div className="prose">
            <h2 className="title">{mission.why.title}</h2>
            {mission.why.lines.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
          <Illustration {...mission.why.image} ratio="3:2" />
        </div>
      </Screen>

      <Screen>
        <h2 className="title">{mission.promises.title}</h2>
        <CardGrid>
          {mission.promises.items.map((promise, index) => (
            <AppCard key={promise.title} glyph={<Icon name={promise.icon} />} label={String(index + 1).padStart(2, '0')} title={promise.title}>
              {promise.text}
            </AppCard>
          ))}
        </CardGrid>
      </Screen>

      <Screen tone="ink">
        <figure className="quote-card">
          <figcaption className="overline">{mission.decide.label}</figcaption>
          <blockquote className="pull-quote">{mission.decide.quote}</blockquote>
        </figure>
      </Screen>

      <Screen>
        <div className="closing">
          <h2 className="title">{mission.person.title}</h2>
          <ButtonLink to="/pledge" variant="secondary">
            {mission.person.link}
          </ButtonLink>
        </div>
      </Screen>
    </>
  )
}
