import Layout from '../components/Layout'
import PlayButton from '../components/PlayButton'
import Seo from '../components/Seo'
import ThemeButton from '../components/ThemeButton'

/** What the app has today, in its own words (`../pomalo`: ui/home MenuItem, sound/Synth.kt, tools/audio/meditations/). */
const WHAT = [
  ['breathe', 'Follow a ring in and out, from three to ten breaths a minute. Tap to pause.'],
  ['guided meditation', 'Five short sessions, from two to seven minutes: arrive, pause, body scan, passing thoughts and kindness.'],
  ['unguided meditation', 'Choose a length and sit in silence. A singing bowl rings at the end.'],
  ['soundscapes', 'Rain, river, ocean, wind and night, and five soft tones. Made by the app as you listen, so they never loop.'],
]

// Seasonal: take Christmas out in early January, and the whole list out at the end of January.
const SEASON = [
  ['for Christmas', 'A look in pine green and candle gold, with slow falling snow. It is in Settings, whenever you like.'],
  ['for the new year', 'A resolution you can keep: five quiet minutes a day. No streaks to lose, nothing to catch up on.'],
]

/** A first screen with the app's breathing ring to breathe along with, then a few quiet lines. All CSS, no images. */
export default function Home() {
  return (
    <Layout>
      <Seo title="Pomalo: breathing and meditation for Android" description="Take it slow. Breathe. One-time purchase on Google Play." />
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
          <p className="quiet">Light, dark and Christmas. No account, no ads, and nothing leaves your phone.</p>
        </section>
      </main>
    </Layout>
  )
}
