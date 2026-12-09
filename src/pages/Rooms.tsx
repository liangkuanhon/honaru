import { Postcard, RoomArt } from '../components/Postcards'
import { Mark, StorePills } from '../components/ui'
import { scrollToSection } from '../router'
import { everyRoom, roomsPage, rooms, sharedTools, type ToolGuide } from '../content'

/** One tool, step by step, on a taped card. */
function Guide({ tool }: { tool: ToolGuide }) {
  return (
    <article className="guide">
      <span className="postcard__tape" aria-hidden="true" />
      <h3 className="guide__name">{tool.name}</h3>
      <p className="guide__hook">{tool.hook}</p>
      <ol className="guide__steps">
        {tool.steps.map((step, index) => (
          <li key={step}>
            <span className="guide__number" aria-hidden="true">
              {index + 1}
            </span>
            <span>{step}</span>
          </li>
        ))}
      </ol>
      {tool.note && <p className="guide__note">{tool.note}</p>}
    </article>
  )
}

/** A titled run of guides that belong to no one Room. */
function HouseTools({ id, label, title, tools, paper }: { id: string; label: string; title: string; tools: ToolGuide[]; paper?: boolean }) {
  return (
    <section className="house-tools" data-tone={paper ? 'paper' : undefined} aria-labelledby={id}>
      <div className="container house-tools__inner">
        <header className="intro">
          <p className="serif-label">{label}</p>
          <h2 id={id} className="display-2">
            {title}
          </h2>
        </header>
        <div className="guides guides--house">
          {tools.map((tool) => (
            <Guide key={tool.name} tool={tool} />
          ))}
        </div>
      </div>
    </section>
  )
}

/** /rooms: the four Rooms as doors to step through, then every tool step by step. */
export function Rooms() {
  return (
    <>
      <section className="container rooms-hero" aria-labelledby="rooms-title">
        <h1 id="rooms-title" className="display">
          {roomsPage.title} <em>{roomsPage.accent}</em>
        </h1>
        <p className="belief">{roomsPage.lead}</p>
        <ul className="doors" aria-label="The Rooms">
          {rooms.map((room) => (
            <li key={room.id}>
              <button type="button" className="door-tab" data-room={room.id} onClick={() => scrollToSection(room.id)}>
                <span className="postcard__tape" aria-hidden="true" />
                <span className="door-tab__scene" aria-hidden="true">
                  <span className="door-tab__spill" />
                  <span className="door-tab__way" />
                  <span className="door-tab__door" />
                  <span className="door-tab__lamp" />
                </span>
                <span className="door-tab__name">{room.label}</span>
                <span className="door-tab__for">{room.audience}</span>
              </button>
            </li>
          ))}
        </ul>
      </section>

      {rooms.map((room) => (
        <section key={room.id} id={room.id} className="room-guide" data-room={room.id} tabIndex={-1} aria-labelledby={`${room.id}-title`}>
          <div className="container room-guide__inner">
            <div className="room-spread__head">
              <Postcard className="room-postcard">
                <RoomArt id={room.id} />
              </Postcard>
              <div className="room-spread__words">
                <p className="serif-label serif-label--room">
                  The {room.label} · {room.audience}
                </p>
                <h2 id={`${room.id}-title`} className="display-2">
                  {room.title}
                </h2>
                <p className="lead">{room.lead}</p>
                <p className="room-guide__also">{room.also}</p>
              </div>
            </div>
            <div className="guides">
              {room.guides.map((tool) => (
                <Guide key={tool.name} tool={tool} />
              ))}
            </div>
          </div>
        </section>
      ))}

      <HouseTools id="shared-title" label={roomsPage.shared.label} title={roomsPage.shared.title} tools={sharedTools} paper />
      <HouseTools id="every-title" label={roomsPage.every.label} title={roomsPage.every.title} tools={everyRoom} />

      <section className="container" aria-labelledby="rules-title">
        <div className="arch-panel" data-tone="night">
          <Mark className="arch-panel__mark" />
          <h2 id="rules-title" className="display-2">
            {roomsPage.rules.title} <em>{roomsPage.rules.accent}</em>
          </h2>
          <dl className="rules">
            {roomsPage.rules.items.map((rule) => (
              <div key={rule.title}>
                <dt>{rule.title}</dt>
                <dd>{rule.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="container ask" aria-labelledby="rooms-ask-title">
        <h2 id="rooms-ask-title" className="display-2">
          {roomsPage.close.title} <em>{roomsPage.close.accent}</em>
        </h2>
        <StorePills />
      </section>
    </>
  )
}
