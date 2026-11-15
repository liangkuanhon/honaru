import { Icon } from '../components/Icon'
import { AppCard, CardGrid, EmailLink, Screen } from '../components/ui'
import { contact } from '../content'

/** One card per inbox: support, everything else, careers. */
export function Contact() {
  return (
    <Screen>
      <p className="overline">Contact</p>
      <h1 className="hero__tagline">Say hello</h1>
      <p className="lead">{contact.lead}</p>
      <CardGrid row>
        {contact.inboxes.map((inbox) => (
          <AppCard key={inbox.email} glyph={<Icon name={inbox.icon} />} title={inbox.title} action={<EmailLink email={inbox.email} />}>
            {inbox.text}
          </AppCard>
        ))}
      </CardGrid>
    </Screen>
  )
}
