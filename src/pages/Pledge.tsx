import { Icon } from '../components/Icon'
import { AppCard, ButtonLink, Mark, Screen } from '../components/ui'
import { pledge } from '../content'

/** Giving back, as a letter: one centred column, why it matters, what we promise. */
export function Pledge() {
  return (
    <>
      <Screen>
        <div className="closing">
          <Mark className="closing__mark" />
          <p className="overline">{pledge.label}</p>
          <h1 className="hero__tagline">{pledge.title}</h1>
          <p className="lead">{pledge.lead}</p>
        </div>
      </Screen>

      <Screen tone="ink">
        <article className="letter">
          <h2 className="overline">{pledge.why.title}</h2>
          <p className="letter__text">{pledge.why.text}</p>
        </article>
      </Screen>

      <Screen>
        <p className="statement statement--centred">{pledge.horizon.text}</p>
      </Screen>

      <Screen tone="ink">
        <div className="closing">
          <AppCard glyph={<Icon name="heart" />} title={pledge.promise.title}>
            {pledge.promise.text}
          </AppCard>
        </div>
      </Screen>

      <Screen>
        <div className="closing">
          <h2 className="title">{pledge.closing.title}</h2>
          <p className="lead">{pledge.closing.lead}</p>
          <ButtonLink to="/contact" variant="secondary">
            Get in touch
          </ButtonLink>
        </div>
      </Screen>
    </>
  )
}
