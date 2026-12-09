import { ArchPanel, Beats, PageHero, Postcard } from '../components/Postcards'
import { ButtonLink, EmailButton, EmailLink, Mark } from '../components/ui'
import { careers, type RoomId } from '../content'

const noteRooms: RoomId[] = ['couple', 'family', 'friends']

/** Careers (owner-approved Postcards design, 2026-12-09): who we hope to meet, how we work, open roles. */
export function Careers() {
  return (
    <>
      <PageHero label={careers.label} title={careers.title} accent={careers.accent} lead={careers.lead}>
        <EmailButton email={careers.email}>Say hello</EmailButton>
      </PageHero>

      <section className="container band" aria-labelledby="people-title">
        <header className="intro">
          <p className="serif-label">{careers.people.title}</p>
          <h2 id="people-title" className="display-2">
            {careers.people.heading.title} <em>{careers.people.heading.accent}</em>
          </h2>
        </header>
        <ul className="notes">
          {careers.people.items.map((item, index) => (
            <li key={item.title} className="note note--tinted" data-room={noteRooms[index % noteRooms.length]}>
              <span className="postcard__tape" aria-hidden="true" />
              <h3 className="note__title">{item.title}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="container band" aria-labelledby="work-title">
        <Postcard className="postcard-back">
          <div className="postcard-back__message">
            <p className="serif-label">{careers.work.title}</p>
            <h2 id="work-title" className="display-3">
              {careers.work.heading}
            </h2>
            <dl className="every__list every__list--serif">
              {careers.work.items.map((item) => (
                <div key={item.title}>
                  <dt>{item.title}</dt>
                  <dd>{item.text}</dd>
                </div>
              ))}
            </dl>
            <div>
              <ButtonLink to="/mission" variant="secondary">
                Read our mission
              </ButtonLink>
            </div>
          </div>
          <div className="postcard-back__address">
            <span className="postcard-back__stamp postcard-back__stamp--mark" aria-hidden="true">
              <span data-tone="night">
                <Mark />
              </span>
            </span>
            <ul>
              {careers.work.address.map((line) => (
                <li key={line}>{line}</li>
              ))}
              <li>
                <EmailLink email={careers.email} />
              </li>
            </ul>
          </div>
        </Postcard>
      </section>

      <section className="container band" aria-labelledby="roles-title">
        <div className="open-role">
          <p className="serif-label">{careers.roles.title}</p>
          <h2 id="roles-title" className="display-3">
            {careers.roles.heading.title} <em>{careers.roles.heading.accent}</em>
          </h2>
          <p>{careers.roles.text}</p>
        </div>
      </section>

      <ArchPanel labelledBy="careers-ask">
        <h2 id="careers-ask" className="display-2">
          <Beats text={careers.closing.title} accent={careers.closing.accent} />
        </h2>
        <p className="lead">{careers.closing.lead}</p>
        <EmailButton email={careers.email}>Say hello</EmailButton>
        <p>
          <EmailLink email={careers.email} />
        </p>
      </ArchPanel>
    </>
  )
}
