import { Icon } from '../components/Icon'
import { CreatorForm } from '../components/forms'
import { ArchPanel, Beats, PageHero, Postcard, PostsArt, Stamp } from '../components/Postcards'
import { EmailLink } from '../components/ui'
import { creators, type RoomId } from '../content'
import { scrollToSection } from '../router'

const cycle: RoomId[] = ['couple', 'family', 'friends', 'travel']

/**
 * Creators (owner-approved Postcards design, 2026-12-09): what the program is, the perks as
 * stamps, the terms in the open, who we hope to meet, questions, then the application. The
 * agreement is sent after approval, never from here.
 */
export function Creators() {
  const { program, app } = creators.intro
  const { terms, closing } = creators

  return (
    <>
      <PageHero label={creators.label} title={creators.title} accent={creators.accent} lead={creators.lead}>
        <div className="store-pills">
          <button type="button" className="button button--primary button--large" onClick={() => scrollToSection('apply')}>
            {creators.apply}
          </button>
          <button type="button" className="button button--secondary button--large" onClick={() => scrollToSection('terms')}>
            {creators.seeTerms}
          </button>
        </div>
        <PostsArt />
      </PageHero>

      <section className="container band" aria-label="About the program">
        <div className="pair">
          {[program, app].map((item, index) => (
            <div key={item.label} data-room={cycle[index * 2]}>
              <Postcard className="qa-card">
                <p className="serif-label">{item.label}</p>
                <h2 className="qa-card__question">{item.question}</h2>
                <p>{item.answer}</p>
              </Postcard>
            </div>
          ))}
        </div>
      </section>

      <section className="container band" aria-labelledby="perks-title">
        <header className="intro">
          <p className="serif-label">{creators.perks.title}</p>
          <h2 id="perks-title" className="display-2">
            {creators.perks.heading.title} <em>{creators.perks.heading.accent}</em>
          </h2>
        </header>
        <ul className="stamps stamps--wide">
          {creators.perks.items.map((perk, index) => (
            <Stamp key={perk.title} name={perk.title} hook={perk.text} room={cycle[index % cycle.length]} />
          ))}
        </ul>
      </section>

      <section id="terms" className="paper-band scroll-target" data-tone="paper" tabIndex={-1} aria-labelledby="terms-title">
        <div className="container band band--flush">
          <header className="intro">
            <p className="serif-label">{terms.label}</p>
            <h2 id="terms-title" className="display-2">
              <Beats text={terms.title} accent={terms.accent} />
            </h2>
            <p className="lead">{terms.lead}</p>
          </header>
          <ul className="tiers">
            {terms.tiers.map((tier) => (
              <li key={tier.label} className="tier-stamp">
                <div className="tier-stamp__face" data-tone={'pool' in tier ? 'night' : undefined}>
                  <p className="serif-label">{tier.label}</p>
                  <h3 className="tier-stamp__share">{tier.share}</h3>
                  <p>{tier.text}</p>
                  {'pool' in tier && tier.pool && (
                    <div className="tier-stamp__pool">
                      <p className="serif-label">{tier.pool.mark}</p>
                      <p>{tier.pool.text}</p>
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ul>
          <div className="side-by-side side-by-side--top">
            <Postcard className="receipt">
              <h3 className="receipt__title">{terms.example.title}</h3>
              <dl className="receipt__rows">
                {terms.example.rows.map((row) => (
                  <div key={row.label}>
                    <dt>{row.label}</dt>
                    <dd>{row.amount}</dd>
                  </div>
                ))}
              </dl>
              <p className="caption">{terms.example.note}</p>
            </Postcard>
            <div className="side-by-side__words">
              <p className="serif-label">{terms.rules.title}</p>
              <dl className="rule-list">
                {terms.rules.items.map((rule) => (
                  <div key={rule.title}>
                    <dt>{rule.title}</dt>
                    <dd>{rule.text}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section className="container band" aria-labelledby="people-title">
        <header className="intro">
          <p className="serif-label">{creators.people.title}</p>
          <h2 id="people-title" className="display-2">
            <Beats text={creators.people.lead} accent={creators.people.accent} />
          </h2>
        </header>
        <div className="guides">
          {creators.people.items.map((item, index) => (
            <article key={item.title} className="guide" data-room={cycle[index % cycle.length]}>
              <span className="postcard__tape" aria-hidden="true" />
              <h3 className="guide__name">{item.title}</h3>
              <p className="guide__hook">{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="container band" aria-labelledby="faq-title">
        <Postcard className="faq-card">
          <p className="serif-label">{creators.faq.label}</p>
          <h2 id="faq-title" className="display-3">
            {creators.faq.title}
          </h2>
          <div className="faq-card__list">
            {creators.faq.items.map((item) => (
              <details key={item.question} name="creators-faq">
                <summary>
                  <h3>{item.question}</h3>
                  <Icon name="chevron" />
                </summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </Postcard>
      </section>

      <ArchPanel id="apply" labelledBy="apply-title">
        <h2 id="apply-title" className="display-2">
          <Beats text={closing.title} accent={closing.accent} />
        </h2>
        <p className="lead">{closing.lead}</p>
        <ol className="arch-steps">
          {closing.steps.map((step, index) => (
            <li key={step.title}>
              <span className="arch-steps__number" aria-hidden="true">
                {index + 1}
              </span>
              <span>
                <strong>{step.title}</strong>
                {step.text}
              </span>
            </li>
          ))}
        </ol>
        <div className="form-card" data-tone="paper">
          <span className="postcard__tape" aria-hidden="true" />
          <CreatorForm />
          <p className="caption">
            {creators.form.note} <EmailLink />
          </p>
        </div>
      </ArchPanel>
    </>
  )
}
