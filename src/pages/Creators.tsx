import { Icon } from '../components/Icon'
import { AppCard, CardGrid, EmailButton, EmailLink, Mark, RoomSquares, Screen } from '../components/ui'
import { creators } from '../content'

/** What the program and Honaru are, why join, who we hope to meet, questions, and where to apply. */
export function Creators() {
  const { program, app } = creators.intro

  return (
    <>
      <Screen>
        <p className="overline">{creators.label}</p>
        <h1 className="hero__tagline">{creators.title}</h1>
        <p className="lead">{creators.lead}</p>
        <EmailButton>{creators.apply}</EmailButton>
        <CardGrid>
          <AppCard glyph={<Mark />} label={program.label} title={program.question}>
            {program.answer}
          </AppCard>
          <AppCard glyph={<RoomSquares />} label={app.label} title={app.question}>
            {app.answer}
          </AppCard>
        </CardGrid>
      </Screen>

      <Screen tone="ink">
        <h2 className="title">{creators.perks.title}</h2>
        <CardGrid>
          {creators.perks.items.map((perk, index) => (
            <AppCard key={perk.title} glyph={<Icon name={perk.icon} />} label={String(index + 1).padStart(2, '0')} title={perk.title}>
              {perk.text}
            </AppCard>
          ))}
        </CardGrid>
      </Screen>

      <Screen>
        <div className="split split--top">
          <div className="prose">
            <h2 className="title">{creators.people.title}</h2>
            <p className="lead">{creators.people.lead}</p>
          </div>
          <ul className="framed-list">
            {creators.people.items.map((item) => (
              <li key={item.title}>
                <h3 className="headline">{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </Screen>

      <Screen tone="ink">
        <div className="faq">
          <h2 className="title">{creators.faq.title}</h2>
          <dl className="faq__list">
            {creators.faq.items.map((item) => (
              <div key={item.question}>
                <dt className="headline">{item.question}</dt>
                <dd>{item.answer}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Screen>

      <Screen>
        <div className="closing">
          <Mark className="closing__mark" />
          <h2 className="title">{creators.closing.title}</h2>
          <p className="lead">{creators.closing.lead}</p>
          <EmailButton>{creators.apply}</EmailButton>
          <p>
            <EmailLink />
          </p>
        </div>
      </Screen>
    </>
  )
}
