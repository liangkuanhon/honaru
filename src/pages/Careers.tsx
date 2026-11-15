import { AppCard, ButtonLink, CardGrid, EmailButton, EmailLink, Numeral, Screen } from '../components/ui'
import { careers } from '../content'

/** Who we hope to meet, how we work, open roles, and how to get in touch. */
export function Careers() {
  return (
    <>
      <Screen>
        <p className="overline">{careers.label}</p>
        <h1 className="hero__tagline">{careers.title}</h1>
        <p className="lead">{careers.lead}</p>
        <EmailButton email={careers.email}>Say hello</EmailButton>
      </Screen>

      <Screen tone="ink">
        <h2 className="title">{careers.people.title}</h2>
        <CardGrid row>
          {careers.people.items.map((item, index) => (
            <AppCard key={item.title} glyph={<Numeral index={index} />} title={item.title}>
              {item.text}
            </AppCard>
          ))}
        </CardGrid>
      </Screen>

      <Screen>
        <div className="split split--top">
          <div className="prose">
            <h2 className="title">{careers.work.title}</h2>
            <ButtonLink to="/mission" variant="secondary">
              Read our mission
            </ButtonLink>
          </div>
          <ul className="framed-list">
            {careers.work.items.map((item) => (
              <li key={item.title}>
                <h3 className="headline">{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </Screen>

      <Screen tone="ink">
        <article className="quote-card">
          <h2 className="title">{careers.roles.title}</h2>
          <p className="lead">{careers.roles.text}</p>
        </article>
      </Screen>

      <Screen>
        <div className="closing">
          <h2 className="title">{careers.closing.title}</h2>
          <p className="lead">{careers.closing.lead}</p>
          <EmailButton email={careers.email}>Say hello</EmailButton>
          <p>
            <EmailLink email={careers.email} />
          </p>
        </div>
      </Screen>
    </>
  )
}
