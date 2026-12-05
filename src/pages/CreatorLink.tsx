import { Mark, StoreBadges } from '../components/ui'
import { creatorLink } from '../content'

/** Where a creator's link lands without the app: hands the code to the app over its own scheme. */
export function CreatorLink({ code }: { code: string }) {
  return (
    <div className="hero container">
      <Mark className="hero__arch" />
      <h1 className="hero__tagline">{creatorLink.title}</h1>
      <p className="lead">{creatorLink.lead(code)}</p>
      <a className="button button--primary" href={`honaru://c/${code}`}>
        {creatorLink.open}
      </a>
      <p>{creatorLink.noApp(code)}</p>
      <StoreBadges />
    </div>
  )
}
