import { Icon } from '../components/Icon'
import { CreatorForm } from '../components/forms'
import { AppCard, CardGrid, EmailLink, Mark, RoomSquares, Screen } from '../components/ui'
import { creators } from '../content'

const numbered = (index: number) => String(index + 1).padStart(2, '0')

/**
 * What the program and Honaru are, why join, the terms in the open, who we hope to meet,
 * questions, and the application. The agreement is sent after approval, never from here.
 */
export function Creators() {
  const { program, app } = creators.intro
  const { terms, closing } = creators

  return (
    <>
      <Screen>
        <p className="overline">{creators.label}</p>
        <h1 className="hero__tagline">{creators.title}</h1>
        <p className="lead">{creators.lead}</p>
        <div className="button-row">
          <a href="#apply" className="button button--primary">
            {creators.apply}
          </a>
          <a href="#terms" className="button button--secondary">
            {creators.seeTerms}
          </a>
        </div>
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
            <AppCard key={perk.title} glyph={<Icon name={perk.icon} />} label={numbered(index)} title={perk.title}>
              {perk.text}
            </AppCard>
          ))}
        </CardGrid>
      </Screen>

      <Screen id="terms">
        <p className="overline">{terms.label}</p>
        <h2 className="title">{terms.title}</h2>
        <p className="lead">{terms.lead}</p>
        <CardGrid row>
          {terms.tiers.map((tier) =>
            'pool' in tier && tier.pool ? (
              // The Custodian: an ink card with an inner frame, the mark and the pool.
              <article key={tier.label} className="app-card tier--top" data-tone="ink">
                <div className="tier__frame">
                  <div className="tier__head">
                    <p className="overline">{tier.label}</p>
                    <Mark />
                  </div>
                  <h3 className="tier__share">
                    {tier.share} <span className="tier__pool">{tier.pool.mark}</span>
                  </h3>
                  <p>{tier.text}</p>
                  <div className="tier__pool-text">
                    <p className="overline">{tier.pool.title}</p>
                    <p>{tier.pool.text}</p>
                  </div>
                </div>
              </article>
            ) : (
              <article key={tier.label} className="app-card">
                <p className="overline">{tier.label}</p>
                <h3 className="tier__share">{tier.share}</h3>
                <p>{tier.text}</p>
              </article>
            ),
          )}
        </CardGrid>
        <div className="split split--top">
          <div className="prose">
            <h3 className="headline">{terms.example.title}</h3>
            <ul className="framed-list framed-list--rows">
              {terms.example.rows.map((row) => (
                <li key={row.label}>
                  <span>{row.label}</span>
                  <span>{row.amount}</span>
                </li>
              ))}
            </ul>
            <p className="caption">{terms.example.note}</p>
          </div>
          <div className="prose">
            <h3 className="headline">{terms.rules.title}</h3>
            <ul className="framed-list">
              {terms.rules.items.map((rule) => (
                <li key={rule.title}>
                  <strong>{rule.title}</strong>
                  <p>{rule.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Screen>

      <Screen tone="ink">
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

      <Screen>
        <div className="faq">
          <h2 className="title">{creators.faq.title}</h2>
          <div className="faq__list">
            {creators.faq.items.map((item) => (
              <details key={item.question} name="creators-faq">
                <summary>
                  <h3 className="headline">{item.question}</h3>
                  <Icon name="chevron" />
                </summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </Screen>

      <Screen id="apply" tone="ink">
        <div className="split split--top">
          <div className="prose">
            <h2 className="title">{closing.title}</h2>
            <p className="lead">{closing.lead}</p>
            <ol className="framed-list">
              {closing.steps.map((step, index) => (
                <li key={step.title}>
                  <p className="overline">{numbered(index)}</p>
                  <h3 className="headline">{step.title}</h3>
                  <p>{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className="prose">
            <CreatorForm />
            <p className="caption">
              {creators.form.note} <EmailLink />
            </p>
          </div>
        </div>
      </Screen>
    </>
  )
}
