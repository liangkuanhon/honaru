import { ArchPanel, Beats, BubblesArt, PageHero, Postcard, TabsArt } from '../components/Postcards'
import { ButtonLink } from '../components/ui'
import { mission } from '../content'

/** The mission (owner-approved Postcards design, 2026-12-09): why we exist, two promises, how we decide. */
export function Mission() {
  return (
    <>
      <PageHero label={mission.label} title={mission.title} accent={mission.accent} lead={mission.lead}>
        <TabsArt />
      </PageHero>

      <section className="container story-lines" aria-labelledby="reason-title">
        <p className="lead">{mission.story.lines}</p>
        <h2 id="reason-title" className="quote-line">
          {mission.reason.quote}
        </h2>
        <p>{mission.reason.lines}</p>
      </section>

      <section className="paper-band" data-tone="paper" aria-labelledby="why-title">
        <div className="container side-by-side">
          <div className="side-by-side__words">
            <p className="serif-label">{mission.why.title}</p>
            <h2 id="why-title" className="display-2">
              {mission.why.heading.title} <em>{mission.why.heading.accent}</em>
            </h2>
            {mission.why.lines.map((line) => (
              <p key={line} className="serif-text">
                {line}
              </p>
            ))}
          </div>
          <Postcard className="side-by-side__art">
            <BubblesArt />
          </Postcard>
        </div>
      </section>

      <section className="container band" aria-labelledby="promises-title">
        <header className="intro">
          <h2 id="promises-title" className="display-2">
            <Beats text={mission.promises.title} accent={mission.promises.accent} />
          </h2>
        </header>
        <ol className="notes notes--two">
          {mission.promises.items.map((promise, index) => (
            <li key={promise.title} className="note">
              <span className="postcard__tape" aria-hidden="true" />
              <span className="note__numeral" aria-hidden="true">
                {index + 1}
              </span>
              <h3 className="note__title">{promise.title}</h3>
              <p>{promise.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <ArchPanel label={mission.decide.label} labelledBy="decide-title">
        <h2 id="decide-title" className="display-2">
          <Beats text={mission.decide.quote} accent={mission.decide.accent} />
        </h2>
      </ArchPanel>

      <section className="container ask" aria-labelledby="person-title">
        <h2 id="person-title" className="display-2">
          <Beats text={mission.person.title} accent={mission.person.accent} />
        </h2>
        <ButtonLink to="/pledge">{mission.person.link}</ButtonLink>
      </section>
    </>
  )
}
