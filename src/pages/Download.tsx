import { useEffect } from 'react'
import { Mark, StoreBadges } from '../components/ui'
import { download, site } from '../content'

// iPadOS calls itself a Mac, so a Mac with a touch screen counts as Apple too.
const isApple = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
// iPhones and iPads go to the App Store; everything else, desktops included, to Google Play.
const store = isApple ? site.stores.appStore : site.stores.googlePlay

/** Where the Download QR code lands: straight on to this device's store, or "coming soon" without a listing. */
export function Download() {
  useEffect(() => {
    // replace, so Back from the store doesn't bounce off this page again.
    if (store) window.location.replace(store)
  }, [])

  return (
    <div className="hero container">
      <Mark className="hero__arch" />
      <h1 className="hero__tagline">{store ? download.title : download.soonTitle}</h1>
      <p className="lead">{store ? download.lead : download.soonLead}</p>
      <StoreBadges />
    </div>
  )
}
