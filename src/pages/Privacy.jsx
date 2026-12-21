import Prose from '../components/Prose'
import Seo from '../components/Seo'
import { site } from '../siteInfo'

/* The app's privacy policy. The source is pomalo/PRIVACY.md: change both together. */
export default function Privacy() {
  return (
    <Prose title="Privacy">
      <Seo title="Privacy · Pomalo" description="Pomalo keeps everything on your phone." path="privacy/" />
      <p className="lede">
        Pomalo, an app by Forge-Tech LLC, has no account, no analytics, no advertising and no tracking. It asks for no permissions and has no
        internet access: what you put in it stays on your phone. The blog in the menu is a web page, which opens in your browser. Phone backups to Google are switched off, so
        uninstalling the app deletes your data.
      </p>

      <h2>Payment</h2>
      <p>Pomalo is bought through Google Play. Google handles the payment; the app never sees your payment details.</p>

      <p>Questions: <a href={`mailto:${site.email}`}>{site.email}</a></p>
    </Prose>
  )
}
