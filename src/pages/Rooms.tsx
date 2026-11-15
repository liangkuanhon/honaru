import { Icon } from '../components/Icon'
import { Mark, RoomSquares, Screen } from '../components/ui'
import { rooms, roomsPage } from '../content'

/** Each Room as a feeling, not a feature list: one tinted card led by a single human moment. */
export function Rooms() {
  return (
    <>
      <Screen>
        <RoomSquares />
        <p className="overline">{roomsPage.label}</p>
        <h1 className="hero__tagline">{roomsPage.title}</h1>
        <p className="lead">{roomsPage.lead}</p>
      </Screen>

      {rooms.map((room, index) => (
        <Screen key={room.id} tone={index % 2 === 0 ? 'ink' : undefined}>
          <article className="room-card" data-tone="room" data-room={room.id}>
            <div className="room-card__head">
              <span className="room-card__icon">
                <Icon name={room.icon} />
              </span>
              <p className="overline">{room.audience}</p>
            </div>
            <p className="room-card__moment">{room.moment}</p>
            <div className="room-card__body">
              <div>
                <h2 className="title">{room.title}</h2>
                <p className="room-card__mood">{room.mood}</p>
              </div>
              <p>{room.text}</p>
            </div>
          </article>
        </Screen>
      ))}

      <Screen tone="ink">
        <div className="closing">
          <Mark className="closing__mark" />
          <p className="statement statement--centred">{roomsPage.closing}</p>
        </div>
      </Screen>
    </>
  )
}
