import Layout from '../components/Layout'
import PlayButton from '../components/PlayButton'
import Seo from '../components/Seo'
import ThemeButton from '../components/ThemeButton'
import { site } from '../siteInfo'

/** What the app has today, in its own words (`../pomalo`: ui/home MenuItem, sound/Synth.kt). */
const WHAT = [
  ['breathe', 'Follow a ring in and out, from three to ten breaths a minute. Or box breathing, a long hum with a foghorn, or a breath hold, each counted in the ring, with lengths you choose. Tap to begin, and to pause. After a few seconds the rest fades away.'],
  ['soundscapes', 'Rain, river, ocean, wind and night, and five soft tones. Made by the app as you listen, so they never loop. Or choose silence, and a singing bowl rings at the end.'],
  ['history', 'Each session lands on a calendar. Say how it went and leave a note, if you like. Tap a day to read it back.'],
]

// Seasonal: take Christmas out in early January, and the whole list out at the end of January.
const SEASON = [
  ['for Christmas', 'A look in pine green and candle gold, with slow falling snow. It is in Settings, whenever you like.'],
  ['for the new year', 'A resolution you can keep: five quiet minutes a day. No streaks to lose, nothing to catch up on.'],
]

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebSite', name: site.name, url: site.url },
    {
      '@type': 'MobileApplication',
      name: site.name,
      url: site.url,
      operatingSystem: 'Android 8.0+',
      applicationCategory: 'HealthApplication',
      installUrl: site.playUrl,
      offers: { '@type': 'Offer', price: site.priceValue, priceCurrency: 'USD' },
      publisher: { '@type': 'Organization', name: site.company, url: site.companyUrl },
    },
  ],
}

/** A first screen with the app's breathing ring to breathe along with, then a few quiet lines. All CSS, no images. */
export default function Home() {
  return (
    <Layout>
      <Seo
        title="Pomalo: breathing app and soundscapes for Android"
        description={`Follow a slow breathing ring, or listen to rain, river and ocean. A calm breathing app for Android with no account and no ads. ${site.price}, once.`}
        jsonLd={jsonLd}
      />
      <main>
        <section className="sea">
          <div className="corner"><ThemeButton /></div>
          <h1>Pomalo</h1>
          <svg className="ring" viewBox="-50 -50 100 100" aria-hidden="true">
            <circle className="fill" r="12" />
            <circle className="e3" r="12" />
            <circle className="e2" r="12" />
            <circle className="e1" r="12" />
            <circle className="main" r="12" />
          </svg>
          <p className="breath" aria-hidden="true"><span className="in">breathe in</span><span className="out">breathe out</span></p>
          <div className="below">
            <p>Take it slow. Breathe.</p>
            <PlayButton />
          </div>
        </section>
        <section className="what" aria-label="What is in it">
          <ul>
            {WHAT.map(([name, text]) => (
              <li key={name}><h2>{name}</h2><p>{text}</p></li>
            ))}
          </ul>
          <ul className="season">
            {SEASON.map(([name, text]) => (
              <li key={name}><h2>{name}</h2><p>{text}</p></li>
            ))}
          </ul>
          <p className="quiet">A breathing app for Android. Light, dark, Christmas and New Year. No account, no ads, and nothing leaves your phone.</p>
        </section>
      </main>
    </Layout>
  )
}
