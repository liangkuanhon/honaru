import { Icon } from '../components/Icon'
import { PageHero, Postcard } from '../components/Postcards'
import { EmailLink } from '../components/ui'
import { contact, type RoomId } from '../content'

const cardRooms: RoomId[] = ['couple', 'family', 'friends']

/** One postcard per inbox (Postcards look, owner 2026-12-09): who it's for, addressed to its email. */
export function Contact() {
  return (
    <>
      <PageHero label={contact.label} title={contact.title} accent={contact.accent} lead={contact.lead} />
      <section className="container band band--near" aria-label="Inboxes">
        <ul className="inbox-cards">
          {contact.inboxes.map((inbox, index) => (
            <li key={inbox.email} data-room={cardRooms[index % cardRooms.length]}>
              <Postcard className="inbox-card">
                <span className="inbox-card__stamp" aria-hidden="true">
                  <span>
                    <Icon name={inbox.icon} />
                  </span>
                </span>
                <h2 className="display-3 inbox-card__title">{inbox.title}</h2>
                <p>{inbox.text}</p>
                <p className="inbox-card__address">
                  <span aria-hidden="true">To: </span>
                  <EmailLink email={inbox.email} />
                </p>
              </Postcard>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
