import { ArchPanel, Beats, PageHero, Postcard, TicketArt } from '../components/Postcards'
import { ButtonLink } from '../components/ui'
import { pledge } from '../content'

/** Giving back (owner-approved Postcards design, 2026-12-09): a ticket home, a letter, the promise. */
export function Pledge() {
  return (
    <>
      <PageHero label={pledge.label} title={pledge.title} accent={pledge.accent} lead={pledge.lead}>
        <TicketArt />
      </PageHero>

      <section className="container band" aria-labelledby="why-title">
        <Postcard className="letter-card">
          <h2 id="why-title" className="serif-label">
            {pledge.why.title}
          </h2>
          <p className="serif-text serif-text--large">{pledge.why.text}</p>
        </Postcard>
      </section>

      <section className="container band">
        <p className="statement-line">
          <Beats text={pledge.horizon.text} accent={pledge.horizon.accent} />
        </p>
      </section>

      <ArchPanel label={pledge.promise.title} labelledBy="promise-title">
        <h2 id="promise-title" className="display-2">
          {pledge.promise.heading.title} <em>{pledge.promise.heading.accent}</em>
        </h2>
        <p className="lead">{pledge.promise.text}</p>
      </ArchPanel>

      <section className="container ask" aria-labelledby="closing-title">
        <h2 id="closing-title" className="display-2">
          <Beats text={pledge.closing.title} accent={pledge.closing.accent} />
        </h2>
        <p className="lead">{pledge.closing.lead}</p>
        <ButtonLink to="/contact">Get in touch</ButtonLink>
      </section>
    </>
  )
}
